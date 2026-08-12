# websocket-issues

## Symptom
WS không connect

## Root cause
JWT hết hạn hoặc sai URL

## Debugging
Refresh cookie, kiểm tra /api/auth/ws-credentials

## Verification
Fix và retest.

## Production notes
Monitor WS reconnect rate.
