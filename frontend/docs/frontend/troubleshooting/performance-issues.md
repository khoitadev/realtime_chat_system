# performance-issues

## Symptom
Scroll lag

## Root cause
List dài không virtualize

## Debugging
@tanstack/react-virtual khi >100 items

## Verification
Fix và retest.

## Production notes
Monitor WS reconnect rate.
