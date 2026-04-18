"use client";

import { useState, useRef } from "react";
import { Camera, Upload, Search, Pill, User, Calendar, Clock } from "lucide-react";

const MOCK_RESULT = {
  patientName: "张三",
  gender: "男",
  age: 45,
  prescription: "调理方",
  medicines: [
    { name: "党参", dosage: "15g", usage: "补中益气" },
    { name: "黄芪", dosage: "20g", usage: "益气固表" },
    { name: "当归", dosage: "12g", usage: "补血活血" },
    { name: "白术", dosage: "10g", usage: "健脾燥湿" },
    { name: "茯苓", dosage: "15g", usage: "利水渗湿" },
    { name: "陈皮", dosage: "8g", usage: "理气健脾" },
    { name: "半夏", dosage: "9g", usage: "燥湿化痰" },
    { name: "炙甘草", dosage: "6g", usage: "调和诸药" },
  ],
  timestamp: new Date().toLocaleString("zh-CN"),
};

type AppState = "idle" | "uploading" | "recognizing" | "result";

export default function Home() {
  const [state, setState] = useState<AppState>("idle");
  const [searchQuery, setSearchQuery] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      simulateRecognition();
    }
  };

  const simulateRecognition = () => {
    setState("uploading");
    setTimeout(() => {
      setState("recognizing");
      setTimeout(() => {
        setState("result");
      }, 2000);
    }, 1000);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setPreviewUrl(null);
      setState("uploading");
      setTimeout(() => {
        setState("recognizing");
        setTimeout(() => {
          setState("result");
        }, 2000);
      }, 1000);
    }
  };

  const handleReset = () => {
    setState("idle");
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-amber-50">
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-green-100">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <Pill className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">中医智能病历助手</h1>
                <p className="text-sm text-gray-500">TCM Medical Assistant</p>
              </div>
            </div>
            <div className="text-sm text-gray-400">
              演示模式 · Mock Mode
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {state === "idle" && (
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <h2 className="text-3xl font-semibold text-gray-700">欢迎使用中医处方识别系统</h2>
              <p className="text-gray-500">拍照或上传处方照片，智能识别药材信息</p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-10 border border-green-100">
              <div className="flex flex-col lg:flex-row gap-8 items-center justify-center">
                <div className="flex-1 max-w-md">
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-green-300 rounded-2xl p-10 text-center cursor-pointer hover:border-green-500 hover:bg-green-50 transition-all duration-300 group"
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                      <Camera className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-lg font-medium text-gray-700 mb-2">拍照 / 上传处方</p>
                    <p className="text-sm text-gray-400">支持 JPG、PNG 格式</p>
                  </div>
                </div>

                <div className="hidden lg:block w-px h-32 bg-gray-200" />

                <div className="flex-1 max-w-md">
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                      placeholder="输入病人姓名搜索..."
                      className="w-full px-5 py-4 pl-12 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all text-lg"
                    />
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <button
                      onClick={handleSearch}
                      disabled={!searchQuery.trim()}
                      className="mt-4 w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-medium hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
                    >
                      搜索病历
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <Camera className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">拍照上传</h3>
                <p className="text-sm text-gray-500">支持拍照或从相册选择处方照片</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                  <Pill className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">智能识别</h3>
                <p className="text-sm text-gray-500">AI 自动识别处方中的药材信息</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                  <User className="w-6 h-6 text-amber-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">病历管理</h3>
                <p className="text-sm text-gray-500">轻松管理和查阅历史处方</p>
              </div>
            </div>
          </div>
        )}

        {(state === "uploading" || state === "recognizing") && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative mb-8">
              {previewUrl && (
                <div className="w-72 h-72 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                  <img src={previewUrl} alt="处方预览" className="w-full h-full object-cover" />
                </div>
              )}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-72 h-72 rounded-2xl border-4 border-green-200 bg-green-50/50 animate-pulse-ring" />
              </div>
              {state === "recognizing" && (
                <div className="absolute inset-0 overflow-hidden rounded-2xl">
                  <div className="w-full h-1 bg-gradient-to-b from-green-400 to-transparent animate-scan-line" />
                </div>
              )}
            </div>
            <h3 className="text-2xl font-medium text-gray-700 mb-2">
              {state === "uploading" ? "正在上传处方..." : "正在识别药材..."}
            </h3>
            <p className="text-gray-500">
              {state === "uploading" ? "请稍候" : "AI 正在分析处方内容"}
            </p>
            <div className="mt-6 flex gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
              <div className="w-3 h-3 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
              <div className="w-3 h-3 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}

        {state === "result" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-gray-800">识别结果</h2>
              <button
                onClick={handleReset}
                className="px-5 py-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
              >
                返回首页
              </button>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 border border-green-100">
              <div className="flex flex-col lg:flex-row gap-8">
                {previewUrl && (
                  <div className="lg:w-1/3">
                    <div className="rounded-2xl overflow-hidden shadow-lg">
                      <img src={previewUrl} alt="处方照片" className="w-full h-auto" />
                    </div>
                  </div>
                )}

                <div className={previewUrl ? "lg:w-2/3" : "w-full"}>
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 mb-6 border border-green-100">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                          <User className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">病人姓名</p>
                          <p className="font-semibold text-gray-800">{MOCK_RESULT.patientName}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                          <span className="text-lg">⚧</span>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">性别</p>
                          <p className="font-semibold text-gray-800">{MOCK_RESULT.gender}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                          <Calendar className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">年龄</p>
                          <p className="font-semibold text-gray-800">{MOCK_RESULT.age}岁</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                          <Clock className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">处方类型</p>
                          <p className="font-semibold text-gray-800">{MOCK_RESULT.prescription}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <Pill className="w-5 h-5 text-green-600" />
                      药材清单
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {MOCK_RESULT.medicines.map((medicine, index) => (
                        <div
                          key={index}
                          className="bg-gray-50 rounded-xl p-4 border border-gray-100 hover:border-green-200 hover:bg-green-50 transition-colors"
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-medium text-gray-800">{medicine.name}</p>
                              <p className="text-sm text-gray-500 mt-1">{medicine.usage}</p>
                            </div>
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-medium">
                              {medicine.dosage}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-100 text-sm text-gray-400 text-right">
                    识别时间：{MOCK_RESULT.timestamp}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-auto py-6 text-center text-sm text-gray-400">
        <p>© 2026 中医智能病历助手 · 演示系统</p>
      </footer>
    </div>
  );
}