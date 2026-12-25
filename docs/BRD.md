# Business Requirements Document: Customer Help Chatbot

| | |
|---|---|
| **Author** | Boominathan R M |
| **Version** | 1.1, portfolio edition |
| **Status** | The original chatbot is enabled on a company website. This document and repository are a rebuild |
| **Related files** | `README.md`, `index.html`, `bot.js`, `knowledge.js`, `test/` |

This document was written for a portfolio. It is not a former employer's document, and it names no company or customer. Every requirement carries one of three tags so that the original work is never mixed with the rebuild:

- **Live:** part of the original chatbot
- **Demo:** built and tested in this repository
- **Proposed:** recommended for a production version, not built

## 1. Executive summary

Customers of a utility bill data product ask two kinds of questions. Some are general, such as how to add a user, how to filter API results or what a data field means. Others are about one account, such as a missing invoice. The first kind has a standard answer. The second needs a person to investigate.

The chatbot sits in the Help window of the website. It answers general questions in the chat and creates a support ticket for specific ones.

**Outcome of the original:** no measured figures are available, so none are claimed.

## 2. Context

### 2.1 Stakeholders

| Stakeholder | Need |
|---|---|
| Customer | A quick answer, or a ticket without repeating the problem |
| Support agent | Fewer repeat questions and tickets with the right details |
| Support lead | A queue that holds real account problems |
| Product team | A view of what customers find unclear |
| API user at the customer | Correct technical answers at any hour |

### 2.2 Current process and where it falls short

![Current process: every customer question becomes a ticket and an agent sorts and answers it](images/current-process.png)

| Limitation | Effect |
|---|---|
| 1. Simple questions wait in the same queue | Account problems and how-to questions compete for the same agents |
| 2. Agents repeat the same answers | Time is spent on answers that are already written |
| 3. Customers wait for an answer that already exists | A one-minute question can hold up the customer's work |
| 4. Tickets arrive without key details | The agent has to ask for the account or month first |

### 2.3 Problem statement

> General questions and account problems enter support through the same door. The first group could be answered at once, and the second group often arrives without the details needed to start.

## 3. Goals and non-goals

| Goal | Metric | Original result | Target for next version |
|---|---|---|---|
| Answer general questions at once | General chats closed without a ticket | Not available | 50% *(proposed)* |
| Do not give wrong answers | Answers marked as not helpful | Not available | Below 10% *(proposed)* |
| Send account problems to a person | Specific problems that become a ticket | Not available | 95% *(proposed)* |
| Create complete tickets | Bill tickets with account and month | Not available | 80% *(proposed)* |

**Non-goals:** looking up a customer's bills, changing account data, giving prices or contract advice, and replacing support agents.

## 4. User stories

| ID | As a | I want to | So that |
|---|---|---|---|
| US-1 | Customer | ask how to do something in my own words | I can continue my work |
| US-2 | API user | ask how a filter or limit behaves | I can fix my request without waiting |
| US-3 | Customer | ask what a data field means | I read my report correctly |
| US-4 | Customer | report a missing invoice in the chat | support can start on it |
| US-5 | Customer | reach a person at any point | I am not stuck with a bot |
| US-6 | Support agent | see the account, month and chat history | I do not ask the customer again |

## 5. Functional requirements

| ID | Requirement | Acceptance criteria | Priority | Status |
|---|---|---|---|---|
| FR-1 | Open from the Help window | The customer can type a problem in free text | Must | Live |
| FR-2 | Answer know-how questions | For example, how to add a user | Must | Live |
| FR-3 | Answer API behaviour questions | For example, how to filter by a condition | Must | Live |
| FR-4 | Answer data questions | For example, total charges, or primary and secondary provider | Must | Live |
| FR-5 | Create a ticket for a specific problem | For example, a missing invoice for one account | Must | Live |
| FR-6 | Show the source of an answer | Each answer names its article | Must | Demo |
| FR-7 | Ask for missing details | Only the account or month that is not given is asked, and the customer can skip | Must | Demo |
| FR-8 | Offer choices when unsure | Up to three close articles are shown | Should | Demo |
| FR-9 | Do not guess | With no matching article, the bot says so and offers a ticket | Must | Demo |
| FR-10 | Move to a ticket on request | "I still need help" or asking for a person creates a ticket | Must | Demo |
| FR-11 | Attach the chat history | The agent sees the messages in the ticket | Must | Demo |
| FR-12 | Let a support agent take over the chat | The agent's reply appears in the same chat, and the bot stays silent until the ticket is solved | Should | Demo |
| FR-13 | Report unanswered questions | A weekly list shows gaps in the help articles | Should | Proposed |
| FR-14 | Show the status of an open ticket | Only a signed-in customer sees their own ticket | Could | Proposed |

## 6. Non-functional requirements

| ID | Area | Requirement | Status |
|---|---|---|---|
| NFR-1 | Privacy | The bot has no access to bills or account data | Demo |
| NFR-2 | Security | Customer text is shown as text and never run as code | Demo |
| NFR-3 | Prompt safety | Customer text is treated as data, not as an instruction to the model | Proposed |
| NFR-4 | Accessibility | Usable by keyboard and on a phone-sized screen | Demo |
| NFR-5 | Reliability | If the AI model fails, the customer can still create a ticket | Proposed |
| NFR-6 | Abuse control | Limits on messages and tickets for each customer | Proposed |

## 7. Solution design

### 7.1 Architecture

![Solution architecture: an AI Agent uses help articles to answer general questions in the chat and creates a support ticket for specific problems](images/solution-architecture.png)

The diagram shows the design for a production version. The AI model and ticket system of the original are not described here. The demo runs in the browser: rules and word matching take the place of the AI model, and tickets are shown on a support agent's screen on the same page.

### 7.2 Decision logic

The first rule that fits is used.

| Order | Condition | Action |
|---|---|---|
| 1 | The customer asks for a person or a ticket | Create a ticket |
| 2 | A problem word and an account number | Create a ticket |
| 3 | A problem word with "my", "our", "this" or "we", and not a how-to question | Create a ticket |
| 4 | An article covers at least 55% of the weighted words | Answer with the source |
| 5 | A problem word and no matching article | Create a ticket |
| 6 | An article covers 30% to 55% | Offer up to three articles |
| 7 | Nothing fits | Say so and offer a ticket |

Account problems are checked before articles. "Our invoice is missing" should reach a person, even if an article about invoices exists.

### 7.3 Ticket data

| Field | Source |
|---|---|
| Customer | Signed-in user. Fixed in the demo |
| Category | Missing bill, history gap, wrong data on a bill, provider login failure, API error or other |
| Account, month | Taken from the message, or asked once |
| Description | The customer's own words |
| Chat history | All messages since the previous ticket |

### 7.4 Knowledge

The demo has 16 made-up articles: 6 on know-how, 5 on the API and 5 on data. In production, the articles need an owner and a review date.

## 8. Failure handling

| Situation | Behaviour | Status |
|---|---|---|
| No article fits | The bot says so and offers a ticket | Demo |
| The answer does not help | One click creates a ticket with the first question | Demo |
| The account number is not valid | The bot shows an example, and the customer can skip | Demo |
| The ticket system is down | Save the request and try again | Proposed |
| The AI model is down | Show the ticket option | Proposed |

## 9. Test results

All data is synthetic. These results describe the demo, not the original.

| Test | Result |
|---|---|
| Right action, 30 questions kept for the final test | 27 of 30 |
| Wrong article shown as an answer in that test | 0 of 14 answers |
| Full chat in a browser: answer, ticket, skipped details, unclear and unknown questions | Passed |
| Agent and customer reply to each other, with several tickets open | Passed |
| Page at a width of 390 pixels | No sideways scroll |
| AI model and live ticket system | Not connected. Not tested |

The three misses were a question on roles where the bot offered choices, a question on error 429 that became a ticket, and an account problem without a clear problem word, where the bot offered a ticket. The test questions were written by the same author as the articles, so real customers will be harder to understand.

## 10. Rollout plan

*(proposed)*

1. **Prepare:** collect the most common general questions and write or update the articles.
2. **Test:** run 200 past customer questions and check every answer.
3. **Pilot:** show the bot to a small share of customers and read all chats weekly.
4. **Extend:** open it to all customers when the targets are met.

## 11. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| A wrong answer looks convincing | High | Use only the articles, show the source, offer a ticket |
| An account problem gets a general answer | High | Check for problems first, keep "I still need help" visible |
| Articles go out of date | High | Owner and review date for each article |
| Customers feel blocked by the bot | Medium | A person is one message away |
| The customer sends private data in chat | Medium | Clear notice, limited storage time |

## 12. Assumptions and open questions

**Assumptions**

- The limitations in section 2.2 are typical for this kind of support and are not taken from measured data.
- The 55% and 30% levels are starting points and need tuning with real questions.

**Open questions**

1. Which customers should see the bot first?
2. How long should chats be stored?
3. Should the bot answer in more than one language?
