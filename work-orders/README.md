# Work-order lifecycle

Planning drafts a scoped order with its ID, objective, inputs, allowed actions, exclusions, acceptance evidence and stop condition. The owner explicitly approves execution. Keep pending orders here. Move an active order to `in-progress/` and place it in `completed/`, `blocked/` or `cancelled/` when the recorded disposition warrants that move.

Coordinate a single writer. Update the order, register and project status in the same commit for a state transition. Count an order awaiting verification as in progress until owner acceptance. A proposed stage on the roadmap grants no execution authority.
