import Link from "next/link";

const terms = [
  {
    title: "Using EndoVision AI",
    text: "EndoVision AI is a web platform for healthcare professionals. You upload an endoscopic image and receive an AI-generated classification, a confidence score and a Grad-CAM heatmap.",
  },
  {
    title: "Not a Medical Diagnosis",
    text: "EndoVision AI is a decision-support tool. Results can be wrong and must never be the only basis for diagnosis or treatment. A qualified clinician must review and confirm every result before any decision is made about a patient.",
  },
  {
    title: "Your Account",
    text: "Provide accurate information when you register and keep your login details confidential. You are responsible for all activity under your account, so let us know right away if you suspect unauthorised access.",
  },
  {
    title: "Images and Patient Data",
    text: "Only upload images you have the right to use, and remove any information that could identify a patient. Your uploads and prediction results are saved to your history. You keep ownership of your images and allow us to process them only to provide the service.",
  },
  {
    title: "Acceptable Use",
    text: "Do not upload unlawful content, attempt to access other users' accounts, disrupt the service, or copy or reverse engineer the model. Accounts that break these rules may be suspended or closed.",
  },
  {
    title: "Availability and Liability",
    text: "We aim to keep the service running but cannot guarantee it will always be available or error-free. To the extent permitted by law, EndoVision AI is not liable for any clinical decision or loss resulting from use of the platform.",
  },
  {
    title: "Changes to These Terms",
    text: "We may update these terms from time to time. Continuing to use EndoVision AI after an update means you accept the new terms.",
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#f5f8fd] to-white">
      <div className="w-full px-3 py-3 sm:px-5 sm:py-5">
        <section className="flex min-h-[calc(100vh-24px)] flex-col overflow-hidden rounded-[24px] border border-blue-100 bg-white shadow-[0_20px_60px_-20px_rgba(37,99,235,0.16)] sm:min-h-[calc(100vh-40px)]">
          {/* HEADER */}
          <div className="border-b border-gray-100 px-6 py-5 sm:px-14 sm:py-6">
            <h1 className="font-heading text-[30px] font-bold tracking-tight text-[#0B1B59] sm:text-[38px]">
              Terms & Conditions
            </h1>
          </div>

          {/* CONTENT */}
          <div className="flex-1 space-y-4 px-6 pb-8 pt-5 sm:px-14 sm:pb-10 sm:pt-6">
            {terms.map((term) => (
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
              By using EndoVision AI, you acknowledge and agree to these terms
              and conditions.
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