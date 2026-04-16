import Container from "../components/Container";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const nav = useNavigate();

  return (
    <Container>
      <div className="flex flex-col justify-end h-full">
        <h1 className="text-2xl font-bold mb-2">
          Welcome to PopX
        </h1>

        <p className="text-gray-500 mb-6">
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit,
        </p>

        <Button
          text="Create Account"
          onClick={() => nav("/register")}
        />

        <div className="mt-3">
          <Button
            text="Already Registered? Login"
            variant="secondary"
            onClick={() => nav("/login")}
          />
        </div>
      </div>
    </Container>
  );
}