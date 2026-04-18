"use client";

import { useState, useRef } from "react";
import { Camera, Upload, Search, Pill, User, Calendar, Clock, ChevronLeft, ChevronRight, Edit } from "lucide-react";

interface Medicine {
  name: string;
  dosage: string;
  usage: string;
}

interface Prescription {
  id: string;
  patientName: string;
  gender: string;
  age: number;
  prescription: string;
  medicines: Medicine[];
  timestamp: string;
  imageUrl: string | null;
}

const MOCK_HISTORY: Prescription[] = [
  {
    id: "1",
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
    timestamp: "2026-04-15 10:30",
    imageUrl: null,
  },
  {
    id: "2",
    patientName: "张三",
    gender: "男",
    age: 45,
    prescription: "清热方",
    medicines: [
      { name: "金银花", dosage: "15g", usage: "清热解毒" },
      { name: "连翘", dosage: "12g", usage: "清热解毒" },
      { name: "薄荷", dosage: "6g", usage: "疏散风热" },
      { name: "桔梗", dosage: "10g", usage: "宣肺利咽" },
    ],
    timestamp: "2026-04-10 14:20",
    imageUrl: null,
  },
  {
    id: "3",
    patientName: "李四",
    gender: "女",
    age: 38,
    prescription: "调经方",
    medicines: [
      { name: "当归", dosage: "15g", usage: "补血活血" },
      { name: "熟地", dosage: "20g", usage: "滋阴补血" },
      { name: "白芍", dosage: "12g", usage: "养血柔肝" },
      { name: "川芎", dosage: "8g", usage: "活血行气" },
    ],
    timestamp: "2026-04-05 09:15",
    imageUrl: null,
  },
];

const MOCK_RESULT: Prescription = {
  id: "new",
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
  imageUrl: null,
};

type AppState = "idle" | "uploading" | "recognizing" | "result" | "history";

export default function Home() {
  const [state, setState] = useState<AppState>("idle");
  const [searchQuery, setSearchQuery] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [editableResult, setEditableResult] = useState<Prescription>({ ...MOCK_RESULT });
  const [searchResults, setSearchResults] = useState<Prescription[]>([]);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [historyRecords, setHistoryRecords] = useState<Prescription[]>([...MOCK_HISTORY]);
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
        setEditableResult({ ...MOCK_RESULT, imageUrl: previewUrl, timestamp: new Date().toLocaleString("zh-CN") });
        setState("result");
      }, 2000);
    }, 1000);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      const results = historyRecords.filter(item => 
        item.patientName.includes(searchQuery.trim())
      );
      setSearchResults(results);
      setState("history");
    }
  };

  const handleSelectPrescription = (prescription: Prescription) => {
    setSelectedPrescription(prescription);
    setState("result");
  };

  const handleBackToHistory = () => {
    setSelectedPrescription(null);
    setState("history");
  };

  const handleReset = () => {
    setState("idle");
    setPreviewUrl(null);
    setEditableResult({ ...MOCK_RESULT });
    setSearchResults([]);
    setSelectedPrescription(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleEditField = (field: keyof Prescription, value: any) => {
    setEditableResult(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    setIsSaving(true);
    // 模拟保存操作
    setTimeout(() => {
      const newPrescription: Prescription = {
        ...editableResult,
        id: Date.now().toString(),
        timestamp: new Date().toLocaleString("zh-CN"),
        imageUrl: previewUrl,
      };
      setHistoryRecords(prev => [newPrescription, ...prev]);
      setIsSaving(false);
      // 这里可以添加实际的保存逻辑，比如调用API
      alert('保存成功！');
    }, 1000);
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
              <div className="flex items-center gap-4">
                {selectedPrescription && (
                  <button
                    onClick={handleBackToHistory}
                    className="flex items-center gap-1 text-green-600 hover:bg-green-50 rounded-lg px-3 py-2 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    <span>返回历史</span>
                  </button>
                )}
                <h2 className="text-2xl font-semibold text-gray-800">识别结果</h2>
              </div>
              <button
                onClick={handleReset}
                className="px-5 py-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
              >
                返回首页
              </button>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 border border-green-100">
              <div className="flex flex-col lg:flex-row gap-8">
                {selectedPrescription?.imageUrl && (
                  <div className="lg:w-1/3">
                    <div className="rounded-2xl overflow-hidden shadow-lg">
                      <img src={selectedPrescription.imageUrl} alt="处方照片" className="w-full h-auto" />
                    </div>
                  </div>
                )}
                {(!selectedPrescription && previewUrl) && (
                  <div className="lg:w-1/3">
                    <div className="rounded-2xl overflow-hidden shadow-lg">
                      <img src={previewUrl} alt="处方照片" className="w-full h-auto" />
                    </div>
                  </div>
                )}

                <div className={(selectedPrescription?.imageUrl || previewUrl) ? "lg:w-2/3" : "w-full"}>
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 mb-6 border border-green-100">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                          <User className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-500">病人姓名</p>
                          <input
                            type="text"
                            value={selectedPrescription ? selectedPrescription.patientName : editableResult.patientName}
                            onChange={(e) => handleEditField('patientName', e.target.value)}
                            disabled={!!selectedPrescription}
                            className="w-full font-semibold text-gray-800 bg-transparent border-b border-transparent hover:border-green-300 focus:border-green-500 outline-none transition-colors"
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                          <span className="text-lg">⚧</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-500">性别</p>
                          <select
                            value={selectedPrescription ? selectedPrescription.gender : editableResult.gender}
                            onChange={(e) => handleEditField('gender', e.target.value)}
                            disabled={!!selectedPrescription}
                            className="w-full font-semibold text-gray-800 bg-transparent border-b border-transparent hover:border-green-300 focus:border-green-500 outline-none transition-colors"
                          >
                            <option value="男">男</option>
                            <option value="女">女</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                          <Calendar className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-500">年龄</p>
                          <input
                            type="number"
                            value={selectedPrescription ? selectedPrescription.age : editableResult.age || ''}
                            onChange={(e) => handleEditField('age', parseInt(e.target.value) || 0)}
                            disabled={!!selectedPrescription}
                            className="w-full font-semibold text-gray-800 bg-transparent border-b border-transparent hover:border-green-300 focus:border-green-500 outline-none transition-colors"
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                          <Clock className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-500">处方类型</p>
                          <input
                            type="text"
                            value={selectedPrescription ? selectedPrescription.prescription : editableResult.prescription}
                            onChange={(e) => handleEditField('prescription', e.target.value)}
                            disabled={!!selectedPrescription}
                            className="w-full font-semibold text-gray-800 bg-transparent border-b border-transparent hover:border-green-300 focus:border-green-500 outline-none transition-colors"
                          />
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
                      {(selectedPrescription ? selectedPrescription.medicines : editableResult.medicines).map((medicine, index) => (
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

                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-400">识别时间：{(selectedPrescription ? selectedPrescription.timestamp : editableResult.timestamp)}</p>
                      {!selectedPrescription && (
                        <button
                          onClick={handleSave}
                          disabled={isSaving}
                          className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-medium hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
                        >
                          {isSaving ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              <span>保存中...</span>
                            </>
                          ) : (
                            <>
                              <span>保存信息</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {state === "history" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-gray-800">历史处方记录</h2>
              <button
                onClick={handleReset}
                className="px-5 py-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
              >
                返回首页
              </button>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 border border-green-100">
              <div className="mb-6">
                <p className="text-gray-600 mb-2">搜索结果：{searchResults.length} 条记录</p>
                <p className="text-sm text-gray-500">显示病人 "{searchQuery}" 的历史处方</p>
              </div>

              <div className="space-y-4">
                {searchResults.map((prescription) => (
                  <div
                    key={prescription.id}
                    onClick={() => handleSelectPrescription(prescription)}
                    className="border border-gray-200 rounded-2xl p-6 hover:border-green-400 hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center">
                          <Pill className="w-8 h-8 text-green-600" />
                        </div>
                        <div>
                          <div className="flex items-center gap-4">
                            <h3 className="font-semibold text-gray-800">{prescription.patientName}</h3>
                            <span className="text-sm text-gray-500">{prescription.gender}，{prescription.age}岁</span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{prescription.prescription}</p>
                          <p className="text-xs text-gray-400 mt-1">{prescription.timestamp}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition-colors" />
                    </div>
                  </div>
                ))}
              </div>

              {searchResults.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <User className="w-10 h-10 text-gray-400" />
                  </div>
                  <p className="text-gray-600">未找到相关记录</p>
                  <p className="text-sm text-gray-400 mt-2">请尝试其他搜索关键词</p>
                </div>
              )}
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