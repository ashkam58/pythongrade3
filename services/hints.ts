/* Hints and extra bug levels that work without any AI service or key. */
const HINTS: [RegExp, string[]][] = [
  [/print/i, ['Put your words inside quotes: print("Hi") 🎈', 'print needs round brackets: print( ... ) 🎪', 'Use the same kind of quote at both ends: " and " 👀']],
  [/debug|syntax|bug/i, ['Read it slowly, one letter at a time. Is print spelled right? 🔍', 'Count the quotes and brackets. Each one needs a partner! 🐛', 'Python cares about capital letters. print is not Print.']],
  [/order/i, ['Python runs from the top line to the bottom line. What must happen first? 🤖', 'Act it out with your hands. Which step feels too early?']],
  [/variable|container/i, ['A variable is a box with a name. name = "Sam" puts Sam in the box. 📦', 'Words need quotes. Numbers do not! 🔢']],
  [/operator|math|number/i, ['* means times and - means take away. ⚔️', 'Try a small number first, then look at the answer.']],
  [/input/i, ['input() waits for you to type something. 🎤', 'Store the answer in a variable so you can use it later.']],
  [/if|condition|else|decision/i, ['if checks a question. The answer is True or False. 🚦', 'Use == to compare. One = puts a value in a box.', 'else runs when the if answer is False.']]
];
const ANY = ['Change one small thing, press Run, and see what happens! 🧪', 'Say out loud what each line does. 🗣️'];
let turn = 0;

export function getHint(context: string, question: string): string {
  const found = HINTS.find(([words]) => words.test(question)) || HINTS.find(([words]) => words.test(context));
  const list = found ? found[1] : ANY;
  return list[turn++ % list.length];
}

const EXTRA_BUGS = [
  { broken: 'print(Dragon)', fixed: ['print("Dragon")', "print('Dragon')"], hint: 'Words need quotes around them.' },
  { broken: 'print("Rocket"', fixed: ['print("Rocket")', "print('Rocket')"], hint: 'A bracket was opened. Is it closed?' },
  { broken: 'pirnt("Banana")', fixed: ['print("Banana")', "print('Banana')"], hint: 'Two letters swapped places.' },
  { broken: 'print["Tiger"]', fixed: ['print("Tiger")', "print('Tiger')"], hint: 'print uses round brackets.' },
  { broken: 'print("Moon)', fixed: ['print("Moon")', "print('Moon')"], hint: 'One quote is missing.' },
  { broken: 'print(Sun")', fixed: ['print("Sun")', "print('Sun')"], hint: 'The text starts without a quote.' }
];
let bug = 0;
export const nextBug = () => EXTRA_BUGS[bug++ % EXTRA_BUGS.length];
