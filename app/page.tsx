export default function Home() {
  // 🔴 빌드 실패 테스트: 타입 오류 강제 생성
  const invalidValue: string = 123; 
  const undefinedFunction = nonExistentFunction(); 
  
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-[#39ff14]">
            Magazine Club
          </h1>
          <p className="max-w-md text-lg leading-8 text-[#39ff14]/80">
            Welcome to Magazine Club Frontend
          </p>
        </div>
      </main>
    </div>
  );
}
