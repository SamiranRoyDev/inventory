# Architecture Decisions

## Multi-Tenancy Approach
This system uses a row-level multi-tenancy strategy where all documents include a `tenantId` field. This approach was chosen for simplicity, scalability, and ease of querying in MongoDB. Tenant isolation is enforced at the application layer using authentication middleware.

Trade-offs:
- Pros: Simple deployment, efficient resource usage, easy scaling
- Cons: Requires strict query discipline to avoid data leaks
## User & Role Model
Users belong to a single tenant and are assigned one of three roles: OWNER, MANAGER, or STAFF. Authorization is enforced at the application layer using role-based middleware. This design ensures clear separation of responsibilities and prevents cross-tenant data access.

