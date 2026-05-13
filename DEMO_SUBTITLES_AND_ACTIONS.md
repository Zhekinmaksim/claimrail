# Claimrail Demo Subtitles And Actions

Use this file as the single recording script for the final 2-minute demo.

## Setup before recording

- `Wallet A` = applicant
- `Wallet B` = verifier
- keep the applicant address copied before switching wallets
- keep the verifier address copied before opening `Reveal policy`
- record on [https://claimrail.xyz](https://claimrail.xyz)
- do not show faucet, retries, or wallet errors in the final cut

## Timeline

### 0:00-0:10

Subtitle:

```text
Claimrail is a private eligibility rail for Solana lending.
```

Action:

- show the intro card
- cut to the main app landing screen

### 0:10-0:20

Subtitle:

```text
The applicant starts with a private dossier, not a public application record.
```

Action:

- stay under `Wallet A`
- open the `Applicant` tab
- show the connected applicant wallet

### 0:20-0:32

Subtitle:

```text
Jurisdiction, accreditation, sanctions status, and borrowing intent are prepared for private compute.
```

Action:

- if needed, click `Initialize vault`
- show the applicant fields
- submit the form

### 0:32-0:42

Subtitle:

```text
Claimrail sends encrypted applicant inputs into Arcium MPC.
```

Action:

- show the submit/progress state
- cut into the result screen

### 0:42-0:54

Subtitle:

```text
The issuer does not receive the full dossier.
```

Action:

- hold on the result screen
- center the eligibility card

### 0:54-1:04

Subtitle:

```text
The issuer receives a minimal eligibility outcome: status, risk tier, borrowing cap, and manual review flag.
```

Action:

- keep the result screen visible
- show `eligible`, `tier`, `borrowing cap`, and `manual review`

### 1:04-1:16

Subtitle:

```text
The applicant decides which verifier can access which claims.
```

Action:

- click `Grant reveal policy`
- in `Verifier wallet`, paste the address of `Wallet B`

### 1:16-1:28

Subtitle:

```text
Access is granted field by field, not as blanket dossier access.
```

Action:

- select two fields in `Reveal policy`
- click `Grant fields`
- show that the applicant progress reaches `Done`

### 1:28-1:36

Subtitle:

```text
Now the flow switches from the applicant to the verifier wallet.
```

Action:

- disconnect `Wallet A`
- connect `Wallet B`

### 1:36-1:46

Subtitle:

```text
The issuer can load dossier status and outcome without reading applicant plaintext.
```

Action:

- open the `Issuer` tab
- in applicant lookup, paste the address of `Wallet A`
- click `Load`

### 1:46-1:54

Subtitle:

```text
The verifier loads the same applicant under a different wallet.
```

Action:

- open the `Verifier` tab
- in applicant lookup, paste the address of `Wallet A`
- click `Load`

### 1:54-2:04

Subtitle:

```text
Only policy-approved claims become revealable.
```

Action:

- click `Reveal` on one approved field
- show the revealed value

### 2:04-2:12

Subtitle:

```text
Selective reveal turns compliance review into a controlled permission flow.
```

Action:

- keep the revealed field on screen
- do not scroll too much

### 2:12-2:20

Subtitle:

```text
Claimrail lets the issuer see a lending verdict, not the full borrower dossier.
```

Action:

- cut to the outro

## Address map during recording

- `Applicant` tab:
  use `Wallet A`
- `Verifier wallet` field in `Reveal policy`:
  paste the address of `Wallet B`
- `Issuer` lookup field:
  paste the address of `Wallet A`
- `Verifier` lookup field:
  paste the address of `Wallet A`

## Minimal on-screen checklist

- `Wallet A` submits the dossier
- `Wallet A` grants two fields to `Wallet B`
- `Wallet B` is connected before opening `Verifier`
- `Wallet A` address is used for both issuer and verifier lookup
- one approved field is revealed on screen before the outro
