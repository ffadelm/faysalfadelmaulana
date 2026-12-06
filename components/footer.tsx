export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mx-auto mb-10 w-full max-w-[58rem] px-4 pb-16 text-center text-gray-500 sm:pb-0">
      <small className="mb-2 block text-xs">
        &copy; {currentYear} Faysal Fadel Maulana. All rights reserved.👌
      </small>
    </footer>
  );
}
