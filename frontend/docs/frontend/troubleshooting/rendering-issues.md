# rendering-issues

## Symptom
Re-render nhiều

## Root cause
Subscribe cả store

## Debugging
useShallow, React.memo

## Verification
Fix và retest.

## Production notes
Monitor WS reconnect rate.
