import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  root: {
    display: "flex",
    height: "100%",
  },
  toolbar: {
    height: "80px",
  },
  content: {
    flexGrow: "1",
    padding: "2em",
    marginLeft: 240,
    [theme.breakpoints.down("sm")]: {
      marginLeft: 0,
    },
  },
}));
