interface Props {
  message: string;
}

const Error = ({ message }: Props) => {
  return (
    <div
      style={{
        color: "red",
        padding: 20,
        textAlign: "center",
      }}
    >
      {message}
    </div>
  );
};

export default Error;
