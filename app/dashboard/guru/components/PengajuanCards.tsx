import { CheckCircle, XCircle, MessageCircleHeart } from "lucide-react";
import { acceptSubmission, declineSubmission } from "@/lib/actions";
import { useFormStatus } from "react-dom";

function SubmitButton({ type }: { type: "accept" | "decline" }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-white shadow-md transition-all transform hover:scale-110 ${
        type === "accept"
          ? "bg-green-600 hover:bg-green-700 disabled:bg-green-400"
          : "bg-red-600 hover:bg-red-700 disabled:bg-red-400"
      } disabled:opacity-70 disabled:cursor-not-allowed`}
    >
      {pending ? (
        <>
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          Memproses...
        </>
      ) : (
        <>
          {type === "accept" ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
          {type === "accept" ? "Terima" : "Tolak"}
        </>
      )}
    </button>
  );
}

export default function PengajuanCards({ pengajuan, userId }: { pengajuan: any[]; userId: string }) {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 mb-10 border border-orange-100">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
        <MessageCircleHeart className="w-10 h-10 text-orange-600" />
        Pengajuan Konseling Baru
      </h2>

      {pengajuan.filter((p) => p.status === "pending").length === 0 ? (
        <p className="text-center text-gray-500 py-12 text-xl">Tidak ada pengajuan baru</p>
      ) : (
        <div className="space-y-6">
          {pengajuan
            .filter((p) => p.status === "pending")
            .map((p) => {
              const acceptWithId = acceptSubmission.bind(null, p.id, Number(userId));
              const declineWithId = declineSubmission.bind(null, p.id, Number(userId));

              return (
                <div
                  key={p.id}
                  className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-6 border-2 border-orange-200 shadow-lg hover:shadow-xl transition"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                    <div className="flex-1">
                      <h4 className="text-2xl font-bold text-orange-800">{p.siswa_name || "Siswa"}</h4>
                      <p className="text-lg font-semibold text-orange-700 mt-1">
                        TOPIK: {p.topik || p.deskripsi || "Tidak ada keluhan"}
                      </p>
                      <p className="text-gray-600 mt-2">
                        {new Date(p.created_at).toLocaleDateString("id-ID", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>

                    <div className="flex gap-4">
                      <form action={acceptWithId}>
                        <SubmitButton type="accept" />
                      </form>
                      <form action={declineWithId}>
                        <SubmitButton type="decline" />
                      </form>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
}