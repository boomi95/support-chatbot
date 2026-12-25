# Customer Help Chatbot

A chat window for a utility bill data product. It answers general questions from help articles and turns account problems into support tickets.

A chatbot like this is enabled on the website of a company I worked for. This repository is a rebuild with made-up articles, customers and tickets. It contains no company code or data.

| | |
|---|---|
| **Problem** | How-to questions and account problems reach support through the same queue |
| **Approach** | Decide if a message is general or specific, then answer or create a ticket |
| **Output** | An answer with its source, or a ticket with category, account, month and chat history |
| **Test** | Right action for 27 of 30 test questions, with no wrong article shown |

## See it work

Download the folder and open `index.html` in a browser. There is nothing to install. Select **Play example** to watch a full conversation, or open **Help** on the customer website and type.

The page shows both sides: the customer's website with the Help chat, and the support agent's screen with the tickets. A reply from the agent appears in the customer's chat.

| Try this | What happens |
|---|---|
| How do I add a new user? | An answer with its source |
| The June invoice is missing for account 4471209 | A ticket at once, as all details are given |
| Our May bill is wrong | The bot asks for the account number, then creates a ticket |
| Can you give us a discount? | The bot does not guess and offers a ticket |

## Architecture

![Solution architecture](docs/images/solution-architecture.png)

This is the design for a production version. In the demo, rules and word matching take the place of the AI model, and tickets appear on the page. No AI service or ticket system is called.

## Design choices

- **Account problems are checked first.** A customer with a missing invoice should not get a how-to article.
- **No guessing.** If no article fits, the bot says so and offers a ticket.
- **Ask once.** The bot asks only for the account or month that is missing, and the customer can skip it.
- **One conversation.** When an agent joins, the bot stays silent until the ticket is solved.
- **No access to account data.** The bot cannot show one customer's data to another.

## Files

| File | Purpose |
|---|---|
| `index.html` | The customer website, the Help chat and the support agent's screen |
| `bot.js` | Decides between answer, choices, ticket and unknown |
| `knowledge.js` | 16 made-up help articles |
| `test/` | 44 questions: 14 for tuning and 30 for the final test |
| `docs/BRD.md` | Requirements, design, test results and risks |

Run the tests with Node.js: `node test/run.js`

## Limits

- Word matching misses questions with unusual wording. An AI model with search by meaning would handle these better.
- The test questions and the articles have the same author, so real results will be lower.
- English only. Sign-in is not included.
