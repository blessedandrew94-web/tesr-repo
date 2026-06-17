# Shawn Kanungo Digital — Step-by-Step Technical Implementation Guide

This document provides a click-by-click, step-by-step guide for a non-technical virtual assistant or operations manager to implement the entire Shawn Kanungo Digital automation engine from scratch.

---

## 🛠️ Selected Tech Stack

Our recommended tech stack balances ease of setup, professional performance, and memory-light design:
1.  **Email Automation:** **ConvertKit** (now Kit) or **ActiveCampaign** (strongly recommended for advanced visual automations and suppression rules). Alternatively, standard mass-email platforms like **Mailchimp** can be used by substituting ConvertKit "Tags" with Mailchimp "Merge Tags" and "Tags," and visual sequences with Mailchimp "Customer Journeys."
2.  **Landing Pages:** Carrd, Webflow, or Astro (for maximum speed and cinematic aesthetics).
3.  **Payment Processing:** Stripe (Stripe Payment Links).
4.  **Integration Engine:** Zapier (or Make.com).
5.  **CRM & Database:** Airtable (for raw flexibility) or HubSpot CRM (Free Tier).
6.  **Application Forms:** Tally.so or Typeform.

---

## Step 1: Configure Custom Fields & Tags in ConvertKit

Before building any landing pages or checkout systems, you must configure the "brain" of your automation: your email service provider (ConvertKit).

### 1.1 Create Custom Fields
1.  Log in to **ConvertKit**.
2.  Navigate to **Grow** > **Subscribers**.
3.  Click on any existing subscriber (or create a test subscriber) to open their profile.
4.  Scroll to the bottom of the details sidebar and click **+ Add a new field**.
5.  Add the following fields (Case-sensitive, use text-field type unless noted):
    *   `primary_social_channel`
    *   `social_handle`
    *   `follower_count`
    *   `target_audience`
    *   `stripe_customer_id`
    *   `lifetime_value`

### 1.2 Create Tags
1.  On the **Subscribers** page, look at the right-hand sidebar under **Tags**.
2.  Click **+ Create a Tag**.
3.  Create the following tags exactly as written (with prefixes):
    *   `SRC: Landing Page: Disruptor Kit`
    *   `SRC: Book QR Code`
    *   `INT: Topic: Generative AI`
    *   `INT: Topic: Cinematic Branding`
    *   `CUST: Content Strategy Vault`
    *   `CUST: Bold Brand Accelerator: Self`
    *   `CUST: Bold Brand Accelerator: Cohort`
    *   `CUST: Elite Brand Session`
    *   `ACT: Applied: Elite Session`
    *   `ACT: Approved: Elite Session`
    *   `ACT: Suppress: All Sales`

---

## Step 2: Build the Landing Pages (Carrd or Webflow)

We recommend **Carrd.co** for a highly cinematic, ultra-fast single-page setup, or **Webflow** for deep custom styling.

### 2.1 The Opt-In Landing Page
1.  Set the background style to **Color** and use `#0D0D0D` (Matte Black).
2.  Add a text element for the pre-headline: `#FFFFFF` (White), Font: **Montserrat**, Size: 0.9em, Weight: Bold, Uppercase. Text: `STOP PLAYING BY THE ALGORITHM'S RULES.`
3.  Add a headline element: Font: **Montserrat** (Extra Bold), Size: 3.2em, Color: `#FFFFFF`. Text: `Build a Personal Brand That Can't Be Ignored.`
4.  Add a text form block. Configure the form:
    *   **Type:** ConvertKit Form Integration (or API).
    *   **Fields:**
        *   `First Name` (Required, Type: Text)
        *   `Email` (Required, Type: Email)
    *   **Button Style:** Background Color `#A855F7` (Electric Purple) or `#EAB308` (Disruptor Gold). Text Color `#000000` (Black), Font: Bold, Text: `SEND ME THE STARTER KIT →`
5.  Set the Form **Redirect Action** to: `https://shawnkanungo.com/content-strategy-vault-oto` (Redirect to the Thank You / OTO page).

### 2.2 The Thank You / OTO Page (`/content-strategy-vault-oto`)
1.  Create a secondary landing page in your editor.
2.  At the top, add a warning banner block: Background `#EAB308` (Disruptor Gold), Text `#000000` (Black), Text: `⚠️ Hold on! Your free Starter Kit is flying to your inbox right now... Read below to double your content speed.`
3.  Add a Headline element: `Unlock the "Content Strategy Vault" for Just $47.`
4.  Embed an **HTML Video Element** (Wistia, YouTube Unlisted, or Vimeo) containing Shawn's OTO Pitch Video.
5.  Add a checkout CTA button:
    *   **Text:** `YES! UPGRADE MY ORDER FOR $47 →`
    *   **Link URL:** Paste your **Stripe Payment Link** (created in Step 3 below).
6.  Below the button, add a text link for declining the offer:
    *   **Text:** `No thanks, I'll figure out the scripting, editing, and slide design on my own.`
    *   **Link URL:** `https://shawnkanungo.com/starter-kit-thank-you` (Standard confirmation page telling them to check their inbox).

---

## Step 3: Configure Stripe & Payment Links

We use **Stripe Payment Links** because they bypass the need for a complex e-commerce cart.

### 3.1 Create the Product
1.  Log in to your **Stripe Dashboard**.
2.  Search for **Product Catalog** in the search bar or go to **More** > **Product Catalog** > **Products**.
3.  Click **+ Add Product**.
4.  Configure the product:
    *   **Name:** `The Content Strategy Vault`
    *   **Description:** `Proven cinematic hooks, 'Strategy is Energy' scripting template, AI video production workflow, and custom presentation slides.`
    *   **Image:** Upload a high-quality mockup graphic of the Vault.
5.  Under **Pricing**:
    *   **Price:** `47.00`
    *   **Currency:** `USD` (or CAD depending on currency preference)
    *   **Type:** `One-time`
6.  Click **Save Product**.

### 3.2 Create the Payment Link
1.  Inside your newly created product screen, click **Create Payment Link** (or go to **Payments** > **Payment Links** > **New**).
2.  Customize the checkout page:
    *   **Promotion Codes:** Disabled.
    *   **Customer Address / Billing Details:** Collection not required (keeps conversions high).
    *   **Collect Phone Numbers:** Optional (disable to reduce checkout friction).
3.  Under **After Payment** settings:
    *   Select **Don't show confirmation page** and redirect customers to a custom URL.
    *   **Redirect URL:** `https://shawnkanungo.com/vault-onboarding` (This page contains their instant Notion download link and access credentials).
4.  Click **Create Link** and copy the generated URL (e.g., `https://buy.stripe.com/abc123xyz`). Paste this into your Thank You / OTO Page CTA button.

---

## Step 4: Map the Automations & Sequences in ConvertKit

Now, we set up the sequences we wrote in `02_email_sequences.md` to trigger and suppress automatically.

### 4.1 Input the Email Sequences
1.  In ConvertKit, go to **Send** > **Sequences**.
2.  Click **+ New Sequence**.
3.  Name it: `01_Welcome_and_Nurture_Sequence`.
4.  Create and paste the content for all 7 emails in order, matching the timing delays:
    *   **Email 1:** Send Immediately. Subject: `Your Disruptor's Starter Kit is inside...`
    *   **Email 2:** Send 1 day after previous. Subject: `Why most content is completely boring`
    *   **Email 3:** Send 1 day after previous. Subject: `The solo creator's unfair advantage`
    *   **Email 4:** Send 2 days after previous. Subject: `How we shoot high-production videos with a phone`
    *   **Email 5:** Send 2 days after previous. Subject: `Does your bio scream "commodity"?`
    *   **Email 6:** Send 2 days after previous. Subject: `Are you a commodity or a category of one?`
    *   **Email 7:** Send 2 days after previous. Subject: `My 3-step script for $20K keynotes (and TikToks)`
5.  Click **Publish** on all emails.
6.  Create a second sequence: `02_Vault_Sales_Sequence`.
7.  Input the 4 sales emails:
    *   **Email 8:** Send 1 day after previous. Subject: `Stop guessing your opening lines`
    *   **Email 9:** Send 1 day after previous. Subject: `How we scripted a video that did 1M+ views`
    *   **Email 10:** Send 1 day after previous. Subject: `Inside the Vault (The $47 shortcut)`
    *   **Email 11:** Send 1 day after previous. Subject: `[Last Chance] Get the Vault for 68% off`
8.  Click **Publish** on all emails.

### 4.2 Establish Automation Visual Canvas (The Rules)
1.  Navigate to **Automations** > **Visual Automations**.
2.  Click **+ New Automation** > **Start from Scratch**.
3.  Set the entry trigger: **Joins a Form** > Select your Landing Page Form.
4.  Directly below the trigger, click the **+** sign and add an Action: **Add Tag** > `SRC: Landing Page: Disruptor Kit`.
5.  Add another Action: **Email Sequence** > Add to `01_Welcome_and_Nurture_Sequence`.
6.  Directly after that sequence ends, add an Action: **Email Sequence** > Add to `02_Vault_Sales_Sequence`.
7.  Now, set up the **Suppression Rule**:
    *   Click on your Visual Automation's Settings.
    *   Under **Exclude Subscribers from this Automation**, select the tag `CUST: Content Strategy Vault` and `ACT: Suppress: All Sales`.
    *   This ensures that if a customer buys the Vault at any point, they are instantly kicked out of this email sequence.

---

## Step 5: Connect Stripe to ConvertKit using Zapier

This integration applies the customer tag and enforces automatic sequence suppression as soon as a payment occurs.

### Zap Workflow: Stripe Purchase to ConvertKit Customer Sync

#### Step 5.1: The Trigger
*   **App:** Stripe
*   **Trigger Event:** `New Charge` (or `New Payment Link Purchase`)
*   **Account:** Link your Stripe Account.
*   **Test Trigger:** Pull a recent charge to ensure connection works.

#### Step 5.2: The Filter (Zapier Paths or Standard Filter)
*   **App:** Filter by Zapier
*   **Only continue if...**
    *   `Description` | `Contains` | `The Content Strategy Vault`

#### Step 5.3: The Action (Find or Create Subscriber)
*   **App:** ConvertKit
*   **Action Event:** `Find or Create Subscriber`
*   **Account:** Link your ConvertKit Account.
*   **Set Up Action:**
    *   **Email:** Map Stripe customer's `Email` field.
    *   **First Name:** Map Stripe customer's billing `Name` field (split or use first string).
    *   **Custom Fields:**
        *   `stripe_customer_id`: Map Stripe `Customer ID`.
        *   `lifetime_value`: Map Stripe `Amount Received` (cumulative).

#### Step 5.4: The Action (Apply Customer Tag)
*   **App:** ConvertKit
*   **Action Event:** `Add Tag to Subscriber`
*   **Set Up Action:**
    *   **Subscriber:** Map the Subscriber ID from Step 5.3.
    *   **Tag:** `CUST: Content Strategy Vault`.
    *   *(Note: This tag application instantly suppresses them from the sales sequences via ConvertKit's visual automation settings).*

---

## Step 6: Create the Airtable CRM (Pipeline Tracking)

To track the high-ticket sales pipeline defined in `03_crm_tracking.md`:

### 6.1 Create the Table
1.  Log in to **Airtable** and create a new Base named: `Shawn Kanungo CRM`.
2.  Rename the first table to `Deals`.
3.  Create the following columns:
    *   `Deal Name` (Single Line Text) - e.g. "John Doe - Elite Session"
    *   `Contact Email` (Email)
    *   `Stage` (Single Select) - Options: `1. Applied`, `2. Reviewed & Approved`, `3. Call Booked`, `4. Proposal Sent`, `5. Closed-Won`, `6. Closed-Lost`.
    *   `Follower Count` (Single Select) - Options: `0-1k`, `1k-10k`, `10k-50k`, `50k+`.
    *   `Primary Social` (Single Line Text)
    *   `Value` (Currency) - Default: $0.00. Set to $2,500.00 when Won.
    *   `Created Date` (Created Time)

### 6.2 Zapier Integration (Application Form to Airtable)
When a lead submits an application for the $2,500 1:1 session (using Tally or Typeform):
1.  **Trigger:** `New Submission in Tally` (or Typeform).
2.  **Action:** `Create Record in Airtable` (Shawn Kanungo CRM > Deals Table).
    *   Map fields directly:
        *   `Deal Name`: `[First Name] [Last Name] - Elite Session`
        *   `Contact Email`: `[Email]`
        *   `Stage`: `1. Applied`
        *   `Follower Count`: `[Follower Count Answer]`
        *   `Primary Social`: `[Social Handle Answer]`
3.  **Action:** `Send Channel Message in Slack`.
    *   Channel: `#leads-high-ticket`
    *   Message Text: `🚨 New High-Ticket Application! *[First Name] [Last Name]* has applied for an Elite Strategy Session. Follower Count: *[Follower Count]*. Primary handle: *[Social Handle]*. Email: *[Email]*.`

---

## Step 7: The pre-launch testing checklist

Before turning on traffic, execute these three test cases to ensure the plumbing is solid:

*   [ ] **Test Case 1: Standard Opt-In**
    *   *Action:* Visit the landing page, enter a test email (e.g., `test+optin@gmail.com`), and submit the form.
    *   *Verification:*
        *   Verify the page redirects instantly to `/content-strategy-vault-oto`.
        *   Check ConvertKit: Verify contact was created with tag `SRC: Landing Page: Disruptor Kit` and entered the `01_Welcome_and_Nurture_Sequence`.
        *   Check inbox: Verify Email 1 arrives within 2 minutes.
*   [ ] **Test Case 2: Tripwire OTO Purchase (Stripe Test Mode)**
    *   *Action:* Click the upgrade CTA button on the OTO page. Complete checkout using Stripe Test Card numbers (e.g., `4242 4242 4242 4242`).
    *   *Verification:*
        *   Verify payment succeeds and redirects you to `/vault-onboarding`.
        *   Check ConvertKit: Verify the contact now has the tag `CUST: Content Strategy Vault` and has been **removed** from the Welcome/Nurture and Sales sequences.
        *   Verify Airtable: Check if a new deal record was created or customer is marked as customer.
*   [ ] **Test Case 3: High-Ticket Application Pipeline**
    *   *Action:* Submit a dummy entry on your Tally application form.
    *   *Verification:*
        *   Check Airtable: Verify a new deal was created under the stage `1. Applied`.
        *   Check Slack: Verify the team notification channel received the alert with lead details.
