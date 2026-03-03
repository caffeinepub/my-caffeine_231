import type { QuoteRequest } from "@/backend.d";
import { RentType } from "@/backend.d";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useActor } from "@/hooks/useActor";
import { useQuery } from "@tanstack/react-query";
import {
  AlertCircle,
  Car,
  ClipboardList,
  Loader2,
  LogOut,
  RefreshCw,
  Shield,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const ADMIN_PASSWORD = "admin1234";
const SESSION_KEY = "admin_authenticated";

function formatKoreanDate(nanoseconds: bigint): string {
  const milliseconds = Number(nanoseconds / BigInt(1_000_000));
  const date = new Date(milliseconds);
  return date.toLocaleString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Seoul",
  });
}

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "true");
      setError(false);
      onLogin();
    } else {
      setError(true);
      setPassword("");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background:
          "linear-gradient(135deg, #0a1628 0%, #1a2744 60%, #0f2038 100%)",
      }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, #c9a227 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, #c9a227 0%, transparent 70%)",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md px-4 relative z-10"
      >
        <Card
          className="border-0 shadow-2xl"
          style={{
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(201,162,39,0.2)",
          }}
        >
          <CardHeader className="text-center pb-4 pt-8">
            <div className="flex items-center justify-center mb-4">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #c9a227, #a8872e)",
                }}
              >
                <Shield className="w-7 h-7 text-white" />
              </div>
            </div>
            <CardTitle
              className="text-2xl font-bold text-white"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              관리자 로그인
            </CardTitle>
            <p
              className="text-sm mt-1"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              카페인 오토 솔루션 관리자 페이지
            </p>
          </CardHeader>
          <CardContent className="px-8 pb-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label
                  htmlFor="admin-password"
                  className="text-sm font-medium"
                  style={{ color: "rgba(255,255,255,0.7)" }}
                >
                  비밀번호
                </Label>
                <Input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(false);
                  }}
                  placeholder="관리자 비밀번호를 입력하세요"
                  data-ocid="admin.password_input"
                  className="h-11 text-white placeholder:text-white/30 focus:ring-1"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: error
                      ? "1px solid #ef4444"
                      : "1px solid rgba(201,162,39,0.3)",
                    outline: "none",
                  }}
                  autoFocus
                />
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-xs flex items-center gap-1"
                    data-ocid="admin.error_state"
                  >
                    <AlertCircle className="w-3 h-3" />
                    비밀번호가 올바르지 않습니다
                  </motion.p>
                )}
              </div>
              <Button
                type="submit"
                className="w-full h-11 font-semibold text-sm transition-all duration-200"
                style={{
                  background: "linear-gradient(135deg, #c9a227, #a8872e)",
                  color: "#0a1628",
                  border: "none",
                }}
                data-ocid="admin.login_button"
              >
                로그인
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const { actor, isFetching: actorLoading } = useActor();

  const {
    data: quotes,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useQuery<QuoteRequest[]>({
    queryKey: ["adminQuoteRequests"],
    queryFn: async () => {
      if (!actor) return [];
      const results = await actor.getAllQuoteRequests();
      return [...results].sort((a, b) => {
        if (a.createdAt > b.createdAt) return -1;
        if (a.createdAt < b.createdAt) return 1;
        return 0;
      });
    },
    enabled: !!actor && !actorLoading,
  });

  const { data: totalCount } = useQuery<bigint>({
    queryKey: ["adminTotalCount"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getTotalQuoteRequests();
    },
    enabled: !!actor && !actorLoading,
  });

  const handleRefresh = () => {
    void refetch();
  };

  return (
    <div className="min-h-screen" style={{ background: "#f5f6fa" }}>
      {/* Header */}
      <header
        className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 shadow-md"
        style={{
          background: "linear-gradient(90deg, #0a1628, #1a2744)",
          borderBottom: "2px solid #c9a227",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded flex items-center justify-center"
            style={{ background: "rgba(201,162,39,0.2)" }}
          >
            <Car className="w-4 h-4" style={{ color: "#c9a227" }} />
          </div>
          <div>
            <h1
              className="font-bold text-base text-white leading-tight"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              카페인 오토 솔루션
            </h1>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
              관리자 대시보드
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isFetching}
            data-ocid="admin.refresh_button"
            className="h-8 text-xs gap-1.5 transition-all"
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(201,162,39,0.4)",
              color: "#c9a227",
            }}
          >
            <RefreshCw
              className={`w-3 h-3 ${isFetching ? "animate-spin" : ""}`}
            />
            새로고침
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onLogout}
            data-ocid="admin.logout_button"
            className="h-8 text-xs gap-1.5 text-white/70 hover:text-white hover:bg-white/10"
          >
            <LogOut className="w-3 h-3" />
            로그아웃
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Stats card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="border-0 shadow-sm overflow-hidden">
            <div
              className="h-1"
              style={{ background: "linear-gradient(90deg, #c9a227, #a8872e)" }}
            />
            <CardContent className="pt-5 pb-5 px-6">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #0a1628, #1a2744)",
                  }}
                >
                  <ClipboardList
                    className="w-5 h-5"
                    style={{ color: "#c9a227" }}
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">
                    총 견적 신청 건수
                  </p>
                  <p
                    className="text-3xl font-bold mt-0.5"
                    style={{
                      color: "#0a1628",
                      fontFamily: "Plus Jakarta Sans, sans-serif",
                    }}
                  >
                    {totalCount !== undefined
                      ? Number(totalCount).toLocaleString()
                      : "—"}
                    <span className="text-base font-medium text-gray-400 ml-1">
                      건
                    </span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Table section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3 pt-5 px-6 flex flex-row items-center justify-between">
              <CardTitle
                className="text-base font-semibold"
                style={{
                  color: "#0a1628",
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                }}
              >
                견적 신청 목록
              </CardTitle>
              {quotes && quotes.length > 0 && (
                <Badge variant="secondary" className="text-xs font-normal">
                  {quotes.length}건
                </Badge>
              )}
            </CardHeader>
            <CardContent className="p-0">
              {isLoading || actorLoading ? (
                <div
                  className="flex items-center justify-center py-20 gap-2 text-gray-400"
                  data-ocid="admin.loading_state"
                >
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="text-sm">데이터를 불러오는 중...</span>
                </div>
              ) : isError ? (
                <div
                  className="flex flex-col items-center justify-center py-20 gap-2"
                  data-ocid="admin.error_state"
                >
                  <AlertCircle className="w-8 h-8 text-red-400" />
                  <p className="text-sm text-gray-500">
                    데이터를 불러오지 못했습니다.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleRefresh}
                    className="mt-1 text-xs"
                  >
                    다시 시도
                  </Button>
                </div>
              ) : !quotes || quotes.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center py-20 gap-3"
                  data-ocid="admin.empty_state"
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ background: "#f0f2f5" }}
                  >
                    <ClipboardList className="w-6 h-6 text-gray-300" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-500">
                      아직 접수된 견적 신청이 없습니다
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      견적 신청이 접수되면 이곳에 표시됩니다
                    </p>
                  </div>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table data-ocid="admin.table">
                    <TableHeader>
                      <TableRow
                        style={{
                          background: "#fafafa",
                          borderBottom: "1px solid #e8e8e8",
                        }}
                      >
                        <TableHead className="w-12 text-xs font-semibold text-gray-500 px-4 py-3">
                          No.
                        </TableHead>
                        <TableHead className="text-xs font-semibold text-gray-500 px-4 py-3 min-w-[80px]">
                          이름
                        </TableHead>
                        <TableHead className="text-xs font-semibold text-gray-500 px-4 py-3 min-w-[120px]">
                          연락처
                        </TableHead>
                        <TableHead className="text-xs font-semibold text-gray-500 px-4 py-3 min-w-[120px]">
                          차량명
                        </TableHead>
                        <TableHead className="text-xs font-semibold text-gray-500 px-4 py-3 min-w-[80px]">
                          유형
                        </TableHead>
                        <TableHead className="text-xs font-semibold text-gray-500 px-4 py-3 min-w-[150px]">
                          메시지
                        </TableHead>
                        <TableHead className="text-xs font-semibold text-gray-500 px-4 py-3 min-w-[140px]">
                          신청일시
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {quotes.map((quote, index) => (
                        <TableRow
                          key={String(quote.id)}
                          data-ocid={`admin.row.${index + 1}`}
                          className="hover:bg-amber-50/50 transition-colors duration-100 border-b border-gray-100"
                        >
                          <TableCell className="text-xs text-gray-400 px-4 py-3.5 font-mono">
                            {index + 1}
                          </TableCell>
                          <TableCell
                            className="text-sm font-medium px-4 py-3.5"
                            style={{ color: "#0a1628" }}
                          >
                            {quote.name}
                          </TableCell>
                          <TableCell className="text-sm px-4 py-3.5 text-gray-600 font-mono tracking-wide">
                            {quote.phone}
                          </TableCell>
                          <TableCell className="text-sm px-4 py-3.5 text-gray-700">
                            {quote.carName}
                          </TableCell>
                          <TableCell className="px-4 py-3.5">
                            {quote.rentType === RentType.lease ? (
                              <Badge
                                className="text-xs font-medium px-2 py-0.5"
                                style={{
                                  background: "rgba(10,22,40,0.08)",
                                  color: "#0a1628",
                                  border: "none",
                                }}
                              >
                                리스
                              </Badge>
                            ) : (
                              <Badge
                                className="text-xs font-medium px-2 py-0.5"
                                style={{
                                  background: "rgba(201,162,39,0.15)",
                                  color: "#7a5e0a",
                                  border: "none",
                                }}
                              >
                                장기렌트
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-sm px-4 py-3.5 text-gray-500 max-w-[200px]">
                            <span className="line-clamp-2">
                              {quote.message ?? "—"}
                            </span>
                          </TableCell>
                          <TableCell className="text-xs px-4 py-3.5 text-gray-400 whitespace-nowrap">
                            {formatKoreanDate(quote.createdAt)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 mt-4">
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()}. 카페인 오토 솔루션 관리자 시스템
        </p>
      </footer>
    </div>
  );
}

export function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    () => sessionStorage.getItem(SESSION_KEY) === "true",
  );

  const handleLogin = () => setIsAuthenticated(true);

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return <Dashboard onLogout={handleLogout} />;
}
