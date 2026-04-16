import Container from "../components/Container";
import Input from "../components/Input";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();

  return (
    <Container>
      <h1 className="text-2xl font-bold mb-2">
        Signin to your PopX account
      </h1>

      <p className="text-gray-500 mb-6">
        Lorem ipsum dolor sit amet,
        consectetur adipiscing elit,
      </p>

      <Input label="Email Address" placeholder="Enter email address" />
      <Input
        label="Password"
        placeholder="Enter password"
        type="password"
      />

      <Button
        text="Login"
        onClick={() => nav("/account")}
      />
    </Container>
  );
}