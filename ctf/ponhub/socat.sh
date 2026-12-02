#!/bin/sh
exec socat TCP-LISTEN:30014,reuseaddr,fork,su=chall \
"EXEC:'./ld-2.31.so --library-path . ./chall',stderr"

