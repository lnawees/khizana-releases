# (sourced) xcodegen from its makers, and nothing for a phone on a cable: Homebrew makes both from their source on an Intel Mac
if [ ! -x /tmp/xg/xcodegen/bin/xcodegen ]; then
  mkdir -p /tmp/xg && curl -sSfL -o /tmp/xg/x.zip https://github.com/yonaskolb/XcodeGen/releases/latest/download/xcodegen.zip && unzip -q -o /tmp/xg/x.zip -d /tmp/xg
  printf '#!/bin/sh\nexit 0\n' > /tmp/xg/xcodegen/bin/idevicesyslog
  chmod +x /tmp/xg/xcodegen/bin/*
fi
export PATH="/tmp/xg/xcodegen/bin:$PATH"
