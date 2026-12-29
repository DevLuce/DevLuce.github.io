"""Attachment hashes of .msg files, read with olefile (BSD, not shipped). A second opinion for corpus.test.mjs.
Usage: python3 -I oracle.py path/to/olefile.whl file.msg ..."""
import base64
import hashlib
import json
import sys

sys.path.insert(0, sys.argv[1])
import olefile  # noqa: E402

out = {}
for path in sys.argv[2:]:
    with olefile.OleFileIO(path) as ole:
        found = [ole.openstream(e).read() for e in ole.listdir(storages=False) if len(e) == 2 and e[0].startswith("__attach") and e[1].lower() == "__substg1.0_37010102"]
        cls = b"".join(ole.openstream(n).read() for n in ("__substg1.0_001A001F", "__substg1.0_001A001E") if ole.exists(n))
        signed = b"SMIME" in cls.replace(b"\0", b"")
        # A signed .msg keeps the whole mail in one attachment: handed back so that a mail reader can open it.
        out[path] = {"hashes": sorted(hashlib.sha256(b).hexdigest() for b in found), "signed": base64.b64encode(found[0]).decode() if signed else None}
print(json.dumps(out))
