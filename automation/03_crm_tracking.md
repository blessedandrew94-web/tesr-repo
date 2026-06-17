# Shawn Kanungo Digital — CRM Tracking, Pipelines & Tagging Schema

An automation system is only as good as the data it collects. This document defines the **CRM database schema**, **lifecycle stages**, **deal pipelines**, and **tagging taxonomy** required to manage leads, track conversions, and identify high-value opportunities for Shawn Kanungo Digital.

---

## 1. CRM Lifecycle Stages & Contact Flow

We segment contacts into five distinct lifecycle stages based on their behavior and interactions with the brand:

```text
  [ Subscriber ] ──► [ Lead ] ──► [ Marketing Qualified ] ──► [ Opportunity ] ──► [ Customer ]
```

1. **Subscriber:** Anyone who has opted into our general list or the weekly *Disruptor Dispatch* newsletter but has not downloaded a specific lead magnet.
2. **Lead:** A contact who has downloaded **The Disruptor's Starter Kit** but has not purchased any paid products or submitted a consulting application.
3. **Marketing Qualified Lead (MQL):** A lead who exhibits high intent (e.g., has clicked on multiple links inside the Vault sales sequence, has visited the Accelerator sales page twice, or opened 80%+ of nurture emails).
4. **Opportunity:** A qualified contact who has submitted an application for the **Elite Brand Strategy Sessions** or requested information about corporate consulting.
5. **Customer:** A contact who has purchased **The Content Strategy Vault ($47)**, the **Bold Brand Accelerator ($497/$997)**, or booked an **Elite Brand Strategy Session ($2,500)**.

---

## 2. Contact Database Schema (Custom Fields)

To personalize email communications and filter high-value consulting opportunities, the following custom fields must be created inside your CRM (HubSpot, ActiveCampaign, or Airtable):

| Field Name | API Identifier | Field Type | Description / Options |
|---|---|---|---|
| **First Name** | `first_name` | Text | Captured at opt-in. |
| **Last Name** | `last_name` | Text | Captured during Stripe checkout or booking. |
| **Primary Social Channel** | `primary_social_channel` | Dropdown | Options: `LinkedIn`, `TikTok`, `Instagram`, `YouTube`, `Other`. |
| **Primary Social Handle** | `social_handle` | Text | e.g., `@johndoe` or LinkedIn URL. |
| **Current Follower Count** | `follower_count` | Number | Tracks their starting point: `0-1k`, `1k-10k`, `10k-50k`, `50k+`. |
| **Primary Audience Type** | `target_audience` | Dropdown | Options: `Aspiring Creator`, `Corporate Professional`, `SME/Author`. |
| **Consulting Goal** | `consulting_goal` | Text (Long) | Open text from application form. |
| **Stripe Customer ID** | `stripe_customer_id` | Text | Syncs automatically from Stripe. |
| **Lifetime Value (LTV)** | `lifetime_value` | Currency | Cumulative purchase history (automatic). |

---

## 3. Tagging Taxonomy (Segmentation Rules)

Tags are used to trigger and stop automated email sequences. We enforce a strict prefixing convention to prevent tag clutter:

### 3.1 Source & Capture Tags (`SRC:`)
Indicates *how* the contact entered our database.
*   `SRC: Landing Page: Disruptor Kit` — Opted in via the main lead magnet page.
*   `SRC: Book QR Code` — Opted in using the QR code in the back of *The Bold Ones* book.
*   `SRC: Direct speaking event` — Manual or Zapier import from a live keynote event.

### 3.2 Lead Interest Tags (`INT:`)
Tracks what content pillars or products they are interested in.
*   `INT: Topic: Generative AI` — Clicked an AI-related link in a newsletter.
*   `INT: Topic: Cinematic Branding` — Clicked a branding/production link.
*   `INT: Product: Bold Brand Accelerator` — Visited the Accelerator sales page.

### 3.3 Product Purchase Tags (`CUST:`)
Crucial for automation suppression. Apply these as soon as a payment is confirmed.
*   `CUST: Content Strategy Vault` — Purchased the $47 Vault.
*   `CUST: Bold Brand Accelerator: Self` — Purchased the $497 self-paced course.
*   `CUST: Bold Brand Accelerator: Cohort` — Purchased the $997 cohort.
*   `CUST: Elite Brand Session` — Purchased the $2,500 1:1 consultation.

### 3.4 Status & Action Tags (`ACT:`)
Used to control high-level list hygiene.
*   `ACT: Suppress: All Sales` — Applied manually or via automated rules to stop all promotional sequences (e.g., if a client is in active high-ticket talks).
*   `ACT: Applied: Elite Session` — Submitted an application form for 1:1 consulting.

---

## 4. Sales Pipeline (Deals) — "Elite Brand Strategy Sessions" ($2,500)

This pipeline is built for high-ticket sales. Because of the premium price point, these are closed via application review and a short 1:1 discovery call.

```text
[1. Applied] ──► [2. Reviewed & Approved] ──► [3. Call Booked] ──► [4. Call Completed] ──► [5. Won / Paid]
                                                                                └──► [6. Lost]
```

### Pipeline Stages & Action Rules:

1.  **Stage: Application Received (Lead Captured)**
    *   *Trigger:* Contact submits the "Elite Session Application Form" (Typeform / Tally).
    *   *CRM Automation:* Create a new Deal in this stage. Assign the deal owner. Send notification email/Slack alert to Shawn's team.
2.  **Stage: Reviewed & Approved (Qualified)**
    *   *Trigger:* Team reviews their social profiles and approves them for an intensive.
    *   *CRM Automation:* Send an automated email with a booking link (Calendly) to schedule the 90-minute intensive. Apply tag `ACT: Approved: Elite Session`.
3.  **Stage: Discovery Call Booked**
    *   *Trigger:* Contact selects a slot on Calendly.
    *   *CRM Automation:* Move the Deal automatically to this stage. Apply tag `ACT: Call Booked: Elite Session`. Stop any automated nudge emails.
4.  **Stage: Proposal Sent / Under Review**
    *   *Trigger:* Shawn completes the initial call and sends the customized high-ticket contract.
    *   *CRM Automation:* Send automatic 3-day follow-up nudge if contract is unsigned.
5.  **Stage: Closed-Won (Paid & Scheduled)**
    *   *Trigger:* Stripe payment is processed or contract is signed.
    *   *CRM Automation:* Set Deal value to **$2,500**. Apply tag `CUST: Elite Brand Session`. Remove tag `ACT: Approved: Elite Session`. Trigger onboarding welcome sequence.
6.  **Stage: Closed-Lost**
    *   *Trigger:* Deal is rejected, lead doesn't book a call, or decides not to move forward.
    *   *CRM Automation:* Move deal here. Archive. Maintain on the standard weekly *Disruptor Dispatch* newsletter list.

---

## 5. Automated CRM Rules (Zaps & Workflows)

### Workflow 1: Instant Suppression (The "Vault Buyer" Rule)
*   **Trigger:** Customer purchases **The Content Strategy Vault ($47)**.
*   **Action:** 
    1. Apply tag `CUST: Content Strategy Vault`.
    2. Remove tag `Lead: Starter Kit Opt-in`.
    3. **Immediately stop/unsubscribe** the contact from the *Welcome Sequence* and the *Vault Sales Sequence*.
    4. Enforce a 24-hour delay, then enroll the contact into the *Vault Customer / Accelerator Upsell Sequence*.

### Workflow 2: Sales Team Alert (The "High-Value Lead" Alarm)
*   **Trigger:** A lead with a follower count of `50k+` or a corporate domain (e.g., `@google.com`, `@boeing.com`) downloads the Starter Kit.
*   **Action:** 
    1. Apply tag `INT: Premium Corporate Lead`.
    2. Send an automated Slack notification to Shawn's team: *"🚨 High-Value Lead Alert: [First Name] [Last Name] ([Company Name]) has downloaded the Disruptor Kit. Follower count: [Follower Count]."*
    3. Task assigned to CRM owner to perform a manual outreach within 4 hours.

    ---

    ## 6. Simplified CRM Schema & Lead-to-Repeat Pipelines (Compliance Specifications)

    To ensure seamless implementation across any CRM software of choice (including ConvertKit, Mailchimp, ActiveCampaign, HubSpot, or Airtable), the tracking engine must support the following specific simplified database fields and pipeline stages:

    ### 6.1 Simplified Core Contact Fields

    | Field Name | CRM Field Key | Data Type | Description & Source |
    |---|---|---|---|
    | **Email** | `email` | Email Address | Unique identifier. Collected at initial opt-in. |
    | **Name** | `first_name` / `name` | Text String | Collected at initial opt-in (First Name only to reduce friction, Full Name at Stripe checkout). |
    | **Source** | `lead_source` | Single Select | Tracks where they came from (e.g., `TikTok`, `LinkedIn`, `YouTube`, `Book QR Code`, `Keynote`). |
    | **Product Purchased** | `product_purchased` | Multi-Select / Text | Track all items bought (e.g., `Content Strategy Vault`, `Accelerator Self-Paced`, `Elite Session`). |
    | **Value** | `lifetime_value` / `ltv` | Currency | Cumulative dollar amount spent (e.g., `$47`, `$544`, `$3,044`). |
    | **Status** | `lead_status` | Single Select | Current CRM stage: `Lead`, `Nurtured`, `Paid`, `Repeat`. |
    | **Tags** | `tags` | Array of Strings | System-level labels applied based on behavior (e.g., `CUST: Content Strategy Vault`). |

    ### 6.2 The Master "Lead-to-Repeat" Pipeline

    While deal-specific pipelines (like our High-Ticket 1:1 Consulting) track sales-cycles, the overarching contact-level pipeline tracks subscriber relationship stages. Every contact progresses through these 4 stages:

    ```text
    [ Stage 1: Lead ] ──► [ Stage 2: Nurtured ] ──► [ Stage 3: Paid ] ──► [ Stage 4: Repeat ]
    ```

    #### Stage 1: Lead
    *   **Definition:** A cold or newly acquired contact who has submitted their email for a free resource (e.g., "The Disruptor's Starter Kit") or opted in via a book QR code.
    *   **CRM Status Value:** `Lead`
    *   **Active Automation:** Enrolled in the **3-Email Welcome Sequence**.

    #### Stage 2: Nurtured
    *   **Definition:** A contact who has completed the Welcome Sequence and is actively opening weekly newsletters ("Disruptor Dispatch") and nurture emails, indicating high interest and familiarity with Shawn's framework.
    *   **CRM Status Value:** `Nurtured`
    *   **Active Automation:** Receiving the **4-Email Nurture Sequence** and **4-Email Sales Sequence for the Vault**.

    #### Stage 3: Paid
    *   **Definition:** A contact who has converted on their first paid product (such as purchasing "The Content Strategy Vault" for \$47).
    *   **CRM Status Value:** `Paid`
    *   **Active Automation:** Kicked out of standard sales sequences. Enrolled in **Post-Purchase Onboarding** and the **Accelerator Upsell Sequence** (featuring a limited-time \$100 discount).

    #### Stage 4: Repeat
    *   **Definition:** A customer who has purchased multiple times or has ascended to our higher-tier offerings (e.g., bought the Vault, then purchased the *Bold Brand Accelerator* or booked an *Elite Brand Strategy Session*).
    *   **CRM Status Value:** `Repeat`
    *   **Active Automation:** Enrolled in the VIP customer list. Suppressed from all low-ticket and mid-ticket sales sequences. Eligible for direct speaking outreach, affiliate programs, or manual corporate consulting offers.

