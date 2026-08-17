# Offline regression checks

Install the existing app dependencies from the repository root. The runner uses the existing TypeScript development dependency.

```sh
node --test test/regression/run.cjs
```

## Contract

Family size must be a whole number between 1 and 10. Rural terrain or off-road usage selects pickup makes first. Otherwise more than four people selects minivans. Cargo space or family trips selects SUVs, fuel efficiency or city navigation selects compact makes, and performance selects luxury makes. Remaining preferences select sedans for one or two people and SUVs for three or four. Every call returns a fresh list of three makes. These are brand suggestions, not a guarantee of seats, safety equipment or off-road capability for an individual model.

## Cases

The cases directory contains JSON Lines records with a readable name, concrete inputs and independently specified expected results. Each line is one executable regression check. The runner rejects duplicate names and fails if fixtures are missing. The TypeScript runners load the real production source with the project's TypeScript compiler and check that caller inputs are preserved. Expected values are checked in, never captured from a run of the implementation.

The corpus includes synthetic malformed inputs and boundary combinations. It exercises the functions described above. It does not establish full app rendering, live API behavior, authentication or deployment readiness.

## Commit dates

These changes were authored in December 2026. Historical dates from February through August 2026 were requested by the repository owner and are commit metadata. Existing commits are preserved.
