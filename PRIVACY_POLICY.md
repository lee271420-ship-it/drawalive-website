# DrawAlive Privacy Policy

**Effective date:** September 11, 2026  
**Last updated:** December 31, 2026

DrawAlive is a family-oriented creative application that helps users turn drawings and photographs into generated images and short videos. This Privacy Policy explains what information DrawAlive processes, why we process it, how long we keep it, when it is shared, and the choices and rights available to you.

DrawAlive is operated under the DrawAlive brand by the publisher identified in the applicable Apple App Store listing. For privacy questions or requests, contact **matt1232026@gmail.com**. You can also visit **https://drawaliveapp.com/**.

This Policy applies to the DrawAlive iOS application, the DrawAlive website, and related services that link to this Policy (collectively, the “Service”). It does not apply to third-party services that have their own privacy notices.

See also the public **[DrawAlive User Agreement and Terms of Use](https://gist.github.com/lee271420-ship-it/3a6641ffe86f299c5189b573e87bfa39)**.

## 1. A note for parents and guardians

DrawAlive is designed for families and creative activities involving children, but the Service is intended to be operated by a parent, guardian, teacher, or other responsible adult. An adult should review this Policy and the User Agreement before a child uses the Service.

We do not knowingly collect personal information directly from a child under 13 in the United States without verifiable parental consent. If you are a parent or guardian and believe that a child under 13 has provided personal information to us without appropriate consent, contact **matt1232026@gmail.com** and we will investigate and delete it when required. Where local law sets a different age threshold, we apply the applicable threshold.

## 2. Information we process

We follow data-minimisation principles and process information that is reasonably necessary to provide, secure, and improve the Service.

### A. Content you choose to use

When you use a creation feature, we may process:

- photographs, scans, drawings, worksheets, or other images you select or capture;
- generated images, generated videos, and temporary processing artifacts;
- a short voice recording, only when you use the Talk feature and allow the microphone. It is processed on your device to move the drawing’s mouth and change the sound of the voice. We never receive it. It leaves your device only if you save or share the finished video yourself;
- creation settings such as selected style, motion, aspect ratio, and generation status; and
- information you include in a support request.

You control what you choose to submit. Please do not upload a photograph, a child’s image, a name, school information, medical information, or another person’s personal information unless you have the right and appropriate permission to do so.

### B. Device, app, and service information

The MVP does not require an account, username, password, or social login. The app creates a random anonymous device identifier and sends it with requests so that the Service can maintain generation status, star balance, usage allowances, subscription entitlements, prevent abuse, and return results to the correct app installation.

Depending on the request and the platform, we may also process:

- app version, operating-system version, device model, language, and time zone;
- request timestamps, feature selections, job identifiers, status, latency, and error information;
- on the DrawAlive website, anonymous visit statistics without cookies: the page viewed, language, referring website, country or region, and clicks on App Store links. To count visitors, the server derives a one-way code from the IP address and browser type that changes every day; the IP address itself is not stored;
- pseudonymous product-interaction events, including app opens, screens visited, drawing and generation steps, subscription-page interactions, and purchase outcomes, to understand usage and improve the Service; these analytics events do not include your drawings, photos, names, email addresses, or payment-card details;
- approximate network and security information that infrastructure providers ordinarily receive when handling a request, such as IP address and request headers; and
- diagnostic information needed to investigate crashes, abuse, fraud, or service failures.

We do not use the anonymous identifier to create a public profile, and we do not use the Service for advertising-based profiling.

### C. Purchases and subscriptions

Purchases are made through Apple’s App Store. Apple processes payment information under Apple’s own terms and privacy policy; DrawAlive does not receive your full payment-card number.

To activate and maintain a subscription, we and our subscription infrastructure may receive or process product identifiers, transaction or entitlement status, purchase and renewal dates, expiration or cancellation status, refund status, and an app/device identifier. RevenueCat may process this information as our subscription-management service provider. We use it to open the membership features shown in the app and to add purchased stars to your balance.

The exact price, taxes, renewal terms, and available products are shown by Apple at purchase.

## 3. How we use information

We use information for the following purposes:

1. **Provide the requested creation.** We send an image to the generation pipeline when you ask DrawAlive to validate, transform, or animate it, then return the result or a processing status.
2. **Operate the Service.** We maintain anonymous job state, enforce generation allowances, restore purchases, display local history, and respond to support requests.
3. **Protect users and the Service.** We detect abuse, fraud, security incidents, unlawful use, and technical attacks; enforce the User Agreement; and keep the Service reliable.
4. **Improve reliability.** We use aggregated or operational information to diagnose failures, measure performance, and improve the user experience. We do not use your private drawings to train a public generative model unless we first obtain a separate permission that clearly explains that use.
5. **Meet legal obligations.** We retain or disclose information where reasonably necessary to comply with law, valid legal process, or the rights and safety of users, the public, and DrawAlive.

## 4. Legal bases for European and UK users

For users in the European Economic Area, the United Kingdom, or another jurisdiction that requires a legal basis, our bases may include:

- **Performance of a contract:** processing an image, delivering a generated result, maintaining usage allowances, and providing a purchased subscription;
- **Legitimate interests:** securing the Service, preventing fraud and abuse, debugging, and improving reliability, balanced against your rights and expectations;
- **Consent:** optional device permissions or any optional processing for which we ask for consent; and
- **Legal obligation:** accounting, consumer-protection, tax, dispute, security, or other legally required purposes.

Where we rely on consent, you may withdraw it at any time. Withdrawal does not affect processing that occurred before withdrawal or processing based on another lawful basis.

## 5. Where processing happens and who receives information

We share information only as needed for the purposes described in this Policy. Categories of recipients include:

- **Apple:** App Store billing, transaction processing, subscription management, and device permissions;
- **RevenueCat:** subscription and entitlement management;
- **Cloudflare:** edge hosting, request handling, security, Durable Objects, and optional database infrastructure for anonymous usage and subscription metadata;
- **Generation providers:** image and video processing providers selected for the requested feature. The current deployment may use OpenAI for image generation and PixStag or another configured provider for video generation. These providers receive the media and request parameters needed to perform the requested generation and are subject to their own terms and privacy practices;
- **Support and professional advisers:** only when needed to answer a request, protect rights, or comply with law; and
- **Authorities or other parties:** when required by law, legal process, or a good-faith belief that disclosure is necessary to protect people, property, or the Service.

We do not sell personal information. We do not share personal information for cross-context behavioural advertising. We do not use third-party advertising SDKs in the MVP.

## 6. Media storage and retention

DrawAlive is designed to minimise server-side media retention:

- Voice recordings made for a talking drawing are temporary files on your device and are deleted when you close the page. They are not uploaded.
- Images and creations saved in the app are stored in the app’s local Application Support storage on your device.
- A compressed image is sent to the generation pipeline only when you request validation, image generation, or video generation.
- The Cloudflare Worker coordinates a job and forwards the request to a generation provider. The Worker is configured not to keep a permanent library of your original images, generated images, or videos.
- Temporary job state, signed result references, logs, usage records, and subscription metadata may remain for as long as reasonably needed to complete the request, prevent abuse, reconcile credits, resolve disputes, comply with law, and maintain security.
- External providers may have their own retention periods and policies. We cannot control or promise the retention practices of a third-party provider; review its privacy notice before using the corresponding feature.

You can delete creations saved on the device from DrawAlive Settings. Uninstalling the app normally removes its local storage under the operating system’s rules. Deleting local media does not automatically delete records already required for billing, security, fraud prevention, or legal compliance.

## 7. International transfers

DrawAlive and its service providers may process information in countries outside your home country, including the United States. Where required, we use an appropriate transfer mechanism and contractual safeguards, such as Standard Contractual Clauses or another lawful mechanism recognised by the applicable regulator. You may contact us for more information about relevant safeguards.

## 8. Your privacy rights

### European Economic Area and United Kingdom

Subject to applicable exceptions, you may have the right to be informed, access your personal data, correct it, request deletion, restrict processing, object to processing, receive a portable copy, withdraw consent, and avoid certain solely automated decisions that produce legal or similarly significant effects. You may also complain to your local data-protection authority.

We normally respond to a verified request within one month. We may ask for information needed to verify that the request concerns your data. Send requests to **matt1232026@gmail.com** with the subject “Privacy Request”.

### United States and California

Depending on where you live and whether a state privacy law applies, you may have rights to know or access the categories and specific pieces of personal information we collect, correct inaccurate information, delete information, opt out of sale or sharing, limit certain uses of sensitive personal information, and receive equal service when exercising those rights. Because we do not sell or share personal information for cross-context behavioural advertising, there is no sale/share opt-out required for that activity in the MVP, but you may still contact us.

California residents may submit a request to know, delete, or correct by emailing **matt1232026@gmail.com**. You may use an authorised agent where permitted by law. We may verify a request using information already associated with the request and will not discriminate against you for exercising a privacy right. We will respond within the time required by applicable law and explain any legally permitted refusal.

### Other jurisdictions

You may have additional rights under the law where you live. Contact us and identify your country or state so that we can route the request appropriately.

## 9. Security

We use reasonable administrative, technical, and organisational safeguards appropriate to the nature of the information, including encrypted network transport, access controls, limited retention, and separation of provider secrets from the app. No internet transmission or storage system is completely secure. Do not submit content that you are not comfortable sending through an online service.

## 10. Cookies and similar technologies

The DrawAlive website may use essential cookies or similar technologies needed to operate the site, remember preferences, protect forms, and understand basic aggregate traffic. The app uses its pseudonymous identifier to collect the product-interaction analytics described above. It does not use advertising identifiers or third-party advertising SDKs. We provide any choices required by law.

## 11. Data breach and communications

If we determine that a security incident creates a notification obligation, we will notify affected people and regulators as required by applicable law. We may send service-related messages through the app or support channel when needed to complete a request, address a security matter, or communicate a material change.

## 12. Changes to this Policy

We may update this Policy when the Service, providers, or legal requirements change. We will change the “Last updated” date, publish the revised version at the same public URL, and provide additional notice or request renewed consent where required. Material changes may cause the app to ask you to review the Policy again.

## 13. Contact

Privacy questions, requests, and complaints can be sent to:

**DrawAlive Privacy Support**  
Email: **matt1232026@gmail.com**  
Website: **https://drawaliveapp.com/**

Please do not include passwords, payment-card numbers, or unnecessary sensitive information in an email.

---

This Policy is written for the current DrawAlive MVP and describes the product configuration known on the effective date. It is not a substitute for legal advice. The operator should confirm its legal entity name, registered address, data-protection officer or EU representative (if required), provider contracts, age/parental-consent flow, and jurisdiction-specific notices before public launch.
