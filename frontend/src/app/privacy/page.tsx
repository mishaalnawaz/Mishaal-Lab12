import Link from "next/link";

const sections = [
  {
    title: "Information We Collect",
    text: "When you register, we collect your name, email address, hospital or institution, and specialization. When you use the platform, we also store the endoscopic images you upload and the AI-generated results linked to your account.",
  },
  {
    title: "How We Use Your Information",
    text: "We use your account details to sign you in and keep your account secure. Your uploaded images and results are used to generate predictions and are saved to your history, so you can review past analyses without uploading again.",
  },
  {
    title: "Patient Information",
    text: "Please remove names, ID numbers and any other details that could identify a patient before uploading an image. EndoVision AI is not designed to store identifiable patient records.",
  },
  {
    title: "Storage and Security",
    text: "Your data is stored in our database and can only be accessed through your authenticated account. We take reasonable steps to protect it, but no online service can guarantee absolute security.",
  },
  {
    title: "Sharing Your Information",
    text: "We do not sell your data or share it with third parties, except where we are required to do so by law.",
  },
  {
    title: "Retention and Deletion",
    text: "We keep your information for as long as your account is active. You can ask us to delete your account and all associated images and results at any time.",
  },
  {
    title: "Your Rights and Contact",
    text: "You can ask to access, correct or delete your information by emailing support@endovision.ai. We may update this policy from time to time, and continued use of EndoVision AI means you accept the updated version.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#f5f8fd] to-white">
      <div className="w-full px-3 py-3 sm:px-5 sm:py-5">
        <section className="flex min-h-[calc(100vh-24px)] flex-col overflow-hidden rounded-[24px] border border-blue-100 bg-white shadow-[0_20px_60px_-20px_rgba(37,99,235,0.16)] sm:min-h-[calc(100vh-40px)]">
          {/* HEADER */}
          <div className="border-b border-gray-100 px-6 py-5 sm:px-14 sm:py-6">
            <h1 className="font-heading text-[30px] font-bold tracking-tight text-[#0B1B59] sm:text-[38px]">
              Privacy Policy
            </h1>
          </div>

          {/* CONTENT */}
          <div className="flex-1 space-y-4 px-6 pb-8 pt-5 sm:px-14 sm:pb-10 sm:pt-6">
            {sections.map((term) => (
              <div key={term.title}>
                <h2 className="font-heading text-[18px] font-semibold text-[#102B57]">
                  {term.title}
                </h2>
                <p className="mt-1 text-justify font-body text-[15px] leading-[1.7] text-gray-600">
                  {term.text}
                </p>
              </div>
            ))}
          </div>

          {/* FOOTER */}
          <div className="flex flex-col gap-3 border-t border-gray-100 bg-[#fbfdff] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-14">
            <p className="font-body text-[12px] leading-5 text-gray-500">
              Your privacy and data security are important to us.
            </p>

            <div className="flex items-center gap-5 font-body text-[13px] font-semibold">
              <a
                href="/"
                className="text-gray-500 transition-colors hover:text-blue-600"
              >
                Home
              </a>

              <Link
                href="/register"
                className="text-blue-600 transition-colors hover:text-blue-700"
              >
                Back to Registration
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}