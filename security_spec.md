# Security Specification (WHS Social Media Management)

## Data Invariants
1. A user can only access their own profile, orders, and payments.
2. Admins can access all data.
3. Orders must have a valid `userId` matching the authenticated user during creation.
4. Services and AI Tools can be viewed by anyone but only modified by admins.
5. Notifications are private to the user.
6. Messages (contact form) can be created by anyone but only read by admins.

## The "Dirty Dozen" Payloads (Deny Cases)
1. **Identity Spoofing**: User A tries to create an order with User B's `userId`.
2. **Privilege Escalation**: User tries to update their own `role` to 'admin'.
3. **Ghost Field**: User tries to add `isVIP: true` to an order.
4. **ID Poisoning**: User tries to create an order with a massive 1MB string as the document ID.
5. **State Shortcutting**: User tries to directly update an order status to 'completed'.
6. **Orphaned Writes**: User tries to create an order referencing a `serviceId` that does not exist.
7. **PII Leak**: User tries to read another user's email/profile.
8. **Resource Poisoning**: User tries to send a message with 5MB of text.
9. **Timestamp Spoofing**: User tries to set a backdated `createdAt`.
10. **Admin Bypass**: User tries to create a document in the `/admins` collection.
11. **Shadow Update**: User tries to update a service's price range.
12. **Query Scraping**: User tries to list all orders without filtering by their own `userId`.

## Security Strategy
- **isValidId(id)**: Enforces regex and size.
- **Master Gate**: Access to sub-resources (if any) derived from parent ownership.
- **Action-Based Updates**: Only specific fields allowed for specific state transitions.
- **Mandatory Schema Validation**: Every write checked against shape and types.
