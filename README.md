# FBC Loans website starter

This is a responsive front-end prototype based on the four supplied screens:
1. Loan calculator
2. Applicant details
3. Mobile contact number
4. Four-digit application PIN entry (not a bank PIN or identity verification)
5. Review and consent

## Important before going live
- This prototype does **not** save applications. The API route sends only a reference number and timestamp to Telegram.
- Connect a secure database and implement server-side validation, access controls, retention rules and a privacy notice before accepting real applications.
- Never collect bank/card PINs, passwords or one-time passcodes. Use a reputable identity-verification provider if identity checks are legally required.
- Confirm the lender's legal identity, licensing, actual interest rate, fees, eligibility criteria, complaints process and privacy obligations. The 5.5% rate shown in the calculator is an illustrative placeholder and must be replaced with the lender's verified terms.
- Add HTTPS and appropriate abuse protection/rate limiting before launch.

## Deploy to Vercel
1. Upload this project to a Git repository and import it into Vercel.
2. In Vercel Project Settings → Environment Variables, add:
   - `TELEGRAM_BOT_TOKEN` = your bot token
   - `TELEGRAM_CHAT_ID` = your destination chat ID
3. Redeploy after adding the variables.
4. Test with dummy information only.

Keep the bot token private. Do not put it in `index.html`, `app.js`, screenshots, or a public repository.


## Four-digit PIN screen
The PIN screen in this prototype is an application-only entry step. It does not authenticate identity, does not verify ownership of a phone number, and does not store or transmit the entered digits. For real identity or phone verification, integrate a reputable verification provider; never collect bank/mobile-money PINs or passwords.
