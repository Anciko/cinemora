import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";

import "./features/counter/counterSlice";
import { useDispatch, useSelector } from "react-redux";
import { increase, decrease, reset } from "./features/counter/counterSlice";

function App() {
  const { count } = useSelector((store) => store.counter);
  const { quantity } = useSelector((store) => store.product);
  

  const dispatch = useDispatch();

  return (
    <>
      <Stack
        spacing={2}
        direction="row"
        sx={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <p>Quantitty is {quantity}</p>
        <h3>Count : {count} </h3>
        <Button variant="contained" onClick={() => dispatch(decrease("Decrease the count."))}>
          Decrease -
        </Button>
        <Button variant="contained" onClick={() => dispatch(increase(2))}>
          Increase +{" "}
        </Button>
        <Button variant="contained" onClick={() => dispatch(reset())}>
          Reset
        </Button>
      </Stack>
    </>
  );
}

export default App;
