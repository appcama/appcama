# Architecture rules

- Share event-period filter helpers between Dashboard and Meus Números, and retain event dates in the visible-events query to avoid duplicate requests and timezone shifts.