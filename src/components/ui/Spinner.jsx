import { BounceLoader } from "react-spinners";

function Spinner({ loading }) {
  const color = "#2b4bee";
  return (
    <BounceLoader
      color={color}
      loading={loading}
      size={50}
      aria-label="Loading Spinner"
    />
  );
}

export default Spinner;
