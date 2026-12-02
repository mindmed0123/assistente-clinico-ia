# AGENTS

- Plan prices and the free allowance used in calculations live in `src/components/medicos/precos.ts`; never hard-code them in a component formula. Why: the simulator once kept an archived price inside its formula.
- `PricingMedicos` is shared by `/` and `/medicos`; a pricing copy change applies to both pages. Why: both pages must advertise what checkout charges.
- Tests live in `src/test/` and run with `bunx vitest run`. Why: every file under `src/routes` is a route.
