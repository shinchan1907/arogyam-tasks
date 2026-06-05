# Permission Matrix

This matrix defines what each role is permitted to execute within the ADOS platform.

| Feature / Entity | Admin | Manager | Member | Viewer |
| :--- | :---: | :---: | :---: | :---: |
| **System Settings** | Full | Read | Denied | Denied |
| **User Roles & Depts** | Create/Edit | Read | Read | Read |
| **Campaigns** | Create/Edit | Create/Edit | View | View |
| **Tasks** | All | All | Create/Edit/Move | Read |
| **Task Handoffs** | Override | Override | Initiate/Accept/Reject| Read |
| **Acknowledge Task (Tier 2)**| Yes | Yes | No | No |
| **Dashboards - Admin** | View | Denied | Denied | Denied |
| **Dashboards - Manager** | View | View | Denied | Denied |
| **Dashboards - Member** | View | View | View (Self) | Read |
| **AI Insights Engine** | Full Access | Dept Level Insights | Personal Insights | Denied |

### Key Business Rules:
- **Tier 2 Acknowledgement**: A task marked as completed by a Member that is Tier 2 moves to `PENDING_REVIEW`. Only a Manager or Admin can acknowledge it to finalize the `COMPLETED` state. If left unacknowledged for 24 hours, the system auto-closes it.
- **Handoff Interventions**: If a task is stuck in a handoff dispute, Managers/Admins can step in and force a reassignment.
- **Contribution Credit**: Members who initiate a handoff are automatically added to the task's `contributors` list, ensuring performance credit upon task completion.
