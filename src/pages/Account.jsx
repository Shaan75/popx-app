import Container from "../components/Container";

export default function Account() {
  return (
    <Container>
      <h2 className="text-lg font-semibold mb-4">
        Account Settings
      </h2>

      <div className="bg-gray-100 p-4 rounded-lg">
        <div className="flex items-center gap-4 mb-3">
          <img
            src="https://i.pravatar.cc/100"
            className="w-12 h-12 rounded-full"
          />

          <div>
            <h3 className="font-semibold">Marry Doe</h3>
            <p className="text-sm text-gray-500">
              Marry@gmail.com
            </p>
          </div>
        </div>

        <p className="text-sm text-gray-600">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr...
        </p>
      </div>
    </Container>
  );
}