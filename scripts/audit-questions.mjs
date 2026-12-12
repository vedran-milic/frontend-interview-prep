import { modules } from "../src/content/index.js";

const LENGTH_RATIO = 1.5;
const STOP = new Set(["the", "a", "an", "and", "or", "of", "to", "in", "on", "is", "it", "that", "this", "for", "with", "as", "be", "by", "not", "you", "your", "are", "at", "from", "so", "when", "its", "can", "one", "does", "do", "only", "than", "then", "if", "no", "every", "each", "but", "was", "which", "what"]);

function words(text) {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9 ]+/g, " ")
      .split(" ")
      .filter((word) => word.length > 2 && !STOP.has(word)),
  );
}

function overlap(a, b) {
  let count = 0;
  for (const word of a) if (b.has(word)) count += 1;
  return count;
}

const warnings = [];
const positions = [0, 0, 0, 0];

for (const module of modules) {
  for (const question of module.questions) {
    positions[question.answer] += 1;
    const correct = question.choices[question.answer];
    const others = question.choices.filter((_, index) => index !== question.answer);
    const longestOther = Math.max(...others.map((choice) => choice.length));
    if (correct.length > longestOther * LENGTH_RATIO) {
      warnings.push(`${question.id} correct choice is ${correct.length} chars, longest distractor ${longestOther}`);
    }
    const explanation = words(question.explanation);
    const scores = question.choices.map((choice) => overlap(words(choice), explanation));
    const best = Math.max(...scores);
    if (best >= 2 && scores[question.answer] < best && scores.filter((score) => score === best).length === 1) {
      const other = scores.indexOf(best);
      warnings.push(`${question.id} explanation shares more words with choice ${other} ("${question.choices[other]}") than with the answer`);
    }
  }
}

for (const warning of warnings) console.log(`warn ${warning}`);
console.log(`${warnings.length} warnings. Correct answers by authored position: ${positions.join(" / ")}. The quiz shuffles choices, so position only matters when reading the bank.`);
