interface Props {
  value: string;
  onChange: (value: string) => void;
}

const StatusFilter = ({ value, onChange }: Props) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: 8,
        marginBottom: 20,
      }}
    >
      <option value="All">All</option>
      <option value="Open">Open</option>
      <option value="In Progress">In Progress</option>
      <option value="Resolved">Resolved</option>
    </select>
  );
};

export default StatusFilter;
