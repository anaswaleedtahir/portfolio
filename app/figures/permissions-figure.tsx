import { Legend } from "./legend";

const organizationCount = 10;
const recordsPerOrganization = 12;
const yourOrganization = 6;
const recordsInAnswer = [1, 2, 5, 8, 9];

const usedStyle = "bg-gain";
const hiddenByRoleStyle = "bg-mark";
const otherOrganizationStyle = "bg-surface inset-ring inset-ring-mark";

/** The records in the answer start like the rest of your organization, then turn green in order. */
function RecordCell({ organization, record }: { organization: number; record: number }) {
  if (organization !== yourOrganization) {
    return <span className={`aspect-square ${otherOrganizationStyle}`} />;
  }
  const order = recordsInAnswer.indexOf(record);
  if (order < 0) return <span className={`aspect-square ${hiddenByRoleStyle}`} />;
  return (
    <span
      className={`draw-use aspect-square ${usedStyle}`}
      style={{ animationDelay: `${order * 70}ms` }}
    />
  );
}

const range = (length: number) => Array.from({ length }, (_, index) => index);

export function PermissionsFigure() {
  return (
    <>
      <div
        aria-label="Ten organizations. An answer uses only some records from one of them: those your role can see."
        className="grid grid-cols-5 gap-2"
        data-reveal="figure"
        role="img"
      >
        {range(organizationCount).map((organization) => (
          <div
            className={`grid grid-cols-4 gap-[3px] border-2 p-1.5 ${
              organization === yourOrganization ? "border-mark" : "border-transparent"
            }`}
            key={organization}
          >
            {range(recordsPerOrganization).map((record) => (
              <RecordCell key={record} organization={organization} record={record} />
            ))}
          </div>
        ))}
      </div>
      <Legend
        items={[
          { swatch: usedStyle, label: "Used in your answer" },
          { swatch: hiddenByRoleStyle, label: "Your organization, not your role" },
          { swatch: otherOrganizationStyle, label: "Other organizations" },
        ]}
      />
      <p className="mt-2 text-muted">This is an illustration, not real records.</p>
    </>
  );
}
