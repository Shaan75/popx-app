import Container from "../components/Container";
import Input from "../components/Input";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();

  return (
    <Container>
      <h1 className="text-2xl font-bold mb-4">
        Create your PopX account
      </h1>

      <Input label="Full Name*" placeholder="Marry Doe" />
      <Input label="Phone number*" placeholder="Marry Doe" />
      <Input label="Email address*" placeholder="Marry Doe" />
      <Input label="Password*" placeholder="Marry Doe" />
      <Input label="Company name" placeholder="Marry Doe" />

      <div className="mb-6">
        <p className="mb-2 text-sm">
          Are you an Agency?*
        </p>

        <div className="flex gap-6">
          <label className="flex items-center gap-2">
            <input type="radio" name="agency" defaultChecked />
            Yes
          </label>

          <label className="flex items-center gap-2">
            <input type="radio" name="agency" />
            No
          </label>
        </div>
      </div>

      <Button
        text="Create Account"
        onClick={() => nav("/account")}
      />
    </Container>
  );
}