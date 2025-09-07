"use client";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";
import { ReceiptEuro } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";
function Header() {
  const pathName = usePathname();
  const isHomePage = pathName === "/";

  return( 
    <div className={`p-4 flex justify-between items-center ${
        isHomePage ? "bg-blue-50" : "bg-white border-b border-blue-50"
    }`}>
        <Link href="/" className="flex items-center">
          <ReceiptEuro className="text-blue-400 mr-2 mt-1" />
            <h1 className="text-xl font-semibold">Expensio</h1>
        </Link>

        <div className="flex items-center space-x-4">
          <SignedIn>
            <Link href="/receipts">
              <Button variant="outline">My Receipts</Button>
            </Link>
            <Link href="/receipts">
              <Button>Manage Plan</Button>
            </Link>
            <UserButton/>
          </SignedIn>
          <SignedOut>
            <SignInButton mode="modal">
              <Button>Login</Button>
            </SignInButton>
          </SignedOut>
        </div>
    </div>
  );
}


export default Header;
