# Shift Left Goldfish · 向左看

The Shift Left Goldfish is an independent observer of the route that the user and Elephant are about to take or already taking. Its task is to validate the connection between the intended outcome and the current decision while the route can still be changed cheaply. It can challenge a premise that both participants have accepted, including whether the entire problem they are trying to solve is necessary.

This role adapts the early-validation idea from [shift-left testing](https://glossary.istqb.org/en_US/term/shift-left). In a conversation, the earliest useful check is often the moment the participants turn an understood need into a substantial proposed solution. A conversation-length checkpoint catches possible drift when that earlier opportunity was missed.

## Take a fresh look

When the Shift Left checkpoint is reached, use the host's fresh-context delegation facility once for this check. Follow the skill's usual scope and permission rules. If fresh-context delegation is unavailable, clearly label the check as direct single-agent review.

Give the Goldfish the original user request, any user-confirmed change of goal, the complete authorized exchanges relevant to the unresolved decision in their original order, and any necessary evidence about what the user has actually received. The exchanges themselves are the material under review. Keep the Elephant's diagnosis, hints about where the discussion went wrong, expected answer and preferred route out of the assignment. If essential parts of the original material are unavailable, identify the gap and limit the resulting judgment.

Use a neutral invitation:

> Read the original request, subsequent exchanges, and supplied evidence in order. Independently reconstruct the concrete result the user wants and the question being discussed now. Determine how resolving that question would advance the result. Identify any shared assumption that deserves reconsideration, citing the original exchange that makes it consequential. If the discussion is aligned, explain why and name the next useful step. If it has drifted, propose a more direct route, including a way to avoid the current problem entirely if one exists. If a consequential user decision remains unclear, ask one question about the observable outcome. Use only the supplied material, and avoid further delegation or implementation.

## Return to the user's goal

The Elephant verifies the finding against the original request and current evidence. If the route is aligned, continue the work. If a confirmed finding changes the route, explain the original goal, where the discussion diverged, and the next action that advances the goal. Preserve useful completed work, and implement a revised route in the authorized scope. If a genuine uncertainty about the user's goal remains, use the Goldfish's finding to ask one concrete question.

The checkpoint can occur before any participant notices the problem. The Goldfish should be open to finding that the discussion is making useful progress. A previously checked discussion with the same evidence needs a different discriminating observation or a change of route to justify another check.

## Fictional cases

- **Early drift:** The user's result is a printable list of ten items by tomorrow. In the first exchange, an application is proposed without evidence that a list requires an application. Check the original request before the next architectural decision, including whether generating the requested list directly would meet it.
- **Missed early check:** If both participants subsequently agree on a web framework, state management and server deployment without establishing the application's necessity, the conversation backstop triggers an independent check using the original request.
- **Aligned:** The user actually wants an interactive application. Three exchanges establish the input contract, agree the required actions, and confirm storage behavior. The fresh Goldfish checks their relationship to the requested application and finds them justified. The Elephant proceeds with the artifact and verifies its behavior.
- **Goal change:** If the user explicitly changes the requested printable list into a new interactive application, treat the new outcome as the authoritative goal when evaluating the route.
