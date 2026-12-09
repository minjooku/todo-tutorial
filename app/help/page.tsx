import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "사용법 | todo",
}

const SECTIONS: { title: string; items: string[] }[] = [
  {
    title: "할 일 추가하기",
    items: [
      "맨 위 입력칸에 할 일을 적고 Enter를 누르면 목록 맨 위에 추가됩니다.",
      "빈칸이나 공백만 있는 내용은 추가되지 않습니다.",
      "새 할 일을 추가하면 보기가 '전체'로 돌아갑니다.",
    ],
  },
  {
    title: "완료 표시하기",
    items: [
      "할 일 왼쪽의 체크박스를 누르면 완료로 표시되고 줄이 그어집니다.",
      "다시 누르면 진행중으로 돌아갑니다.",
    ],
  },
  {
    title: "내용 고치기",
    items: [
      "할 일 글자를 더블클릭하면 고칠 수 있습니다.",
      "Enter를 누르거나 다른 곳을 클릭하면 저장되고, Esc를 누르면 취소됩니다.",
      "내용을 모두 지우고 저장하면 원래 내용이 그대로 남습니다.",
    ],
  },
  {
    title: "지우기",
    items: [
      "할 일 오른쪽의 휴지통 버튼을 누르면 그 항목이 지워집니다.",
      "완료한 일이 있으면 목록 아래에 '완료한 일 지우기' 버튼이 나타나, 완료한 일을 한 번에 지울 수 있습니다.",
    ],
  },
  {
    title: "골라 보기",
    items: [
      "'전체', '진행중', '완료' 탭으로 보고 싶은 할 일만 골라 볼 수 있습니다.",
    ],
  },
  {
    title: "저장",
    items: [
      "할 일은 지금 쓰는 브라우저에 자동으로 저장되어, 새로고침해도 남아 있습니다.",
      "다른 브라우저나 다른 기기에서는 보이지 않습니다.",
    ],
  },
]

export default function HelpPage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <div className="flex flex-col gap-2">
        <Link
          href="/"
          className="text-sm text-muted-foreground underline-offset-4 hover:underline"
        >
          ← 할 일로 돌아가기
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
      </div>
      {SECTIONS.map(({ title, items }) => (
        <section key={title} className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold">{title}</h2>
          <ul className="flex list-disc flex-col gap-1 pl-5 text-sm text-muted-foreground">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}
