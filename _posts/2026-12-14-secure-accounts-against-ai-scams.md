---
layout: news-story
section: News
topic: Cybersecurity
title: How to Secure Your Accounts Against AI Scams Without Slowing Yourself Down
date: 2026-12-14 00:00:00 -0500
permalink: /news/secure-accounts-against-ai-scams/
description: Use passkeys, reliable account recovery, and a verification step for high-stakes requests to protect yourself from AI-assisted scams.
---
*By Diamond Tech Solutions*

A vendor emails you an invoice with new bank details. A few minutes later, someone who sounds like your boss calls and tells you to pay it. The email looks right. The voice sounds right. Would your usual payment process catch the scam?

AI makes familiar scams more convincing. You can protect yourself without scrutinizing every message or adding another code to every login. Make everyday sign-ins easier with passkeys, then add a verification step where a mistake would cost you money or access.

## Start with the email that resets everything else

Open your primary email account's security settings directly and look for **Passkeys**. A passkey can let you sign in with the same fingerprint, face scan, or PIN you already use to unlock your device. It works with the legitimate service's domain, so a look-alike login page can't use that passkey to sign in to the real account.

For personal accounts, a synced passkey can make signing in across your own devices easier. Secure the account that manages that sync, too. For business administrators or anyone who can change company-wide access, consider a device-bound FIDO2 security key and enroll a spare. Keep the spare somewhere secure, separate from the key you carry.

Do your primary email first. Then move to your password manager, your Apple, Google, or Microsoft account, and any financial account that supports passkeys. Where a site still requires a password, let a password manager generate a different one for every site. Use an authenticator app when offered. If text-message verification is the only second factor available, use it.

## Set up recovery while you can still sign in

Imagine your phone goes missing tonight. Could you still get into your email and password manager tomorrow morning?

Update your recovery information and set up a second sign-in method supported by the service. If the service issues recovery codes, store them somewhere secure that you can reach even if you're locked out. A printed copy in a safe is one option. Test a backup sign-in in a separate browser session while your usual session is still open. Once you've confirmed the backup works, review whether the service allows you to remove weaker fallback methods you no longer need.

## Protect what happens after you log in

Signing in creates a session so you can keep working without authenticating on every click. If malware steals a session cookie or token, an attacker may be able to reuse that session even when you signed in with a passkey. Keep your operating system and browser on automatic updates, and remove browser extensions you no longer need.

One of the newer defenses is **device-bound sessions**. Where supported, the service ties a session credential to your device so a stolen copy is harder to reuse elsewhere. Google has made Device Bound Session Credentials generally available for supported Google sessions in Chrome on Windows. Microsoft Entra offers Token Protection through Conditional Access for supported configurations. Coverage varies by platform, app, browser, and license, so check the current support before rolling it out.

If you manage Microsoft 365, pilot phishing-resistant sign-ins with a small group. Use Conditional Access report-only mode to see what would be blocked before enforcing the policy. Test emergency access separately so you can still get in if a rollout goes sideways.

## Make one phone call before anything consequential changes

When a vendor asks you to update their bank details, call the number your company already has on file. If someone who sounds like a family member asks for money, hang up and call their saved number. Apply the same rule when someone asks IT to reset MFA or enroll a new device. Use the verification process and contact information you established before the request arrived.

For a small business, a simple rule goes a long way. Verify new payment instructions through a known contact and require a second person to approve the change. Regular invoices can follow the usual workflow. The extra step applies when the destination changes.

**Start with one account today.** Set up a passkey for your main email and confirm you can still get in if you lose your phone. If you run a business, make sure the people who handle invoices know which number to call before changing where money goes.

Diamond Tech Solutions helps small businesses set up passkeys, protect Microsoft 365 and Google Workspace accounts, and build recovery procedures that fit how their teams work. [Contact Diamond Tech Solutions](https://diamondtech.us/).

### Sources

- [NIST Digital Identity Guidelines on authentication and account recovery](https://pages.nist.gov/800-63-4/sp800-63b.html)
- [Google Workspace announcement on device-bound sessions in Chrome on Windows](https://workspaceupdates.googleblog.com/2026/05/prevent-account-takeovers-with-DBSC-now-generally-available-in-the-Chrome-browser-for-Windows.html)
- [Microsoft Entra Token Protection support and requirements](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-token-protection)
- [Microsoft guidance on deploying phishing-resistant sign-ins](https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-deploy-phishing-resistant-passwordless-authentication)
- [FTC guidance on AI voice-cloning scams](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes)
