// app/settings/page.tsx —— 正例：metadata 从 Server Component 导出，交互拆到子组件
import SettingsForm from './settings-form';

export const metadata = { title: '设置' };

export default function Page() {
  return (
    <main>
      <h1>设置</h1>
      <SettingsForm />
    </main>
  );
}
