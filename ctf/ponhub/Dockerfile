FROM ubuntu:20.04

ENV DEBIAN_FRONTEND=noninteractive

RUN apt update && apt install -y \
    gcc socat \
    libseccomp-dev \
    libgcc-9-dev \
    libstdc++-9-dev \
    pwgen

# Create user
RUN useradd -m chall

WORKDIR /home/chall

COPY chall.c .
COPY libc-2.31.so ./libc.so.6
COPY ld-2.31.so .
COPY flag.txt .
COPY socat.sh .

RUN gcc chall.c -o chall \
  -O2 \
  -fstack-protector-strong \
  -fPIE -pie \
  -Wl,-z,relro,-z,now

RUN chmod 744 flag.txt \
    && chmod +x socat.sh \
    && chown -R root:root . \
    && chown chall:chall chall flag.txt

USER root

CMD ["./socat.sh"]
