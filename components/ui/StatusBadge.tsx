import { Badge } from "@/components/ui/Badge";

type Status =
  | "pending"
  | "accepted"
  | "declined"
  | "ready"
  | "in_progress"
  | "completed"
  | "verified"
  | "rejected";

interface StatusBadgeProps {
  status: Status;
}

export function StatusBadge({
  status,
}: StatusBadgeProps) {
  const config: Record<
    Status,
    {
      label: string;
      variant:
        | "default"
        | "success"
        | "warning"
        | "danger"
        | "orange";
    }
  > = {
    pending: {
      label: "Pending",
      variant: "warning",
    },

    accepted: {
      label: "Accepted",
      variant: "success",
    },

    declined: {
      label: "Declined",
      variant: "danger",
    },

    ready: {
      label: "Ready",
      variant: "orange",
    },

    in_progress: {
      label: "In Progress",
      variant: "orange",
    },

    completed: {
      label: "Completed",
      variant: "success",
    },

    verified: {
      label: "Verified",
      variant: "success",
    },

    rejected: {
      label: "Rejected",
      variant: "danger",
    },
  };

  const current = config[status];

  return (
    <Badge variant={current.variant}>
      {current.label}
    </Badge>
  );
}