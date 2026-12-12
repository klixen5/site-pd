import { StatCard } from './StatCard'
import { SectionCard } from './SectionCard'
import { useAuth } from '../../../entities/user'
import testIcon from '../../../shared/assets/icons/tests.svg'
import materialsIcon from '../../../shared/assets/icons/trainings.svg'
import documentsIcon from '../../../shared/assets/icons/documents.svg'
import resultsIcon from '../../../shared/assets/icons/results.svg'
import styles from './HomePage.module.css'


export function HomePage() {
  const { user } = useAuth()

  if (user === null) {
    return <h1>Вход не выполнен</h1>
  }

  return (
    <div className={styles.homePage}>
      <header className={styles.heading}>
        <h1 className={styles.title}>Добро пожаловать, {user.name}!</h1>
        <h2 className={styles.subtitle}>
          Обучение и проверка знаний по охране труда
        </h2>
      </header>

      <section className={styles.statistics}>
        <StatCard count={8} label="Доступные тесты" />
        <StatCard count={5} label="Пройдено тестов" />
        <StatCard count={4} label="Успешно сдано" />
      </section>

      <section className={styles.partitions}>
        <h2 className={styles.sectionsTitle}>Разделы обучения</h2>
        <div className={styles.sections}>
          <SectionCard
            icon={testIcon}
            title="Тестирование"
            description="Проверьте свои знания по охране труда"
            linkText="Перейти к тестам"
            linkPath="/tests"
          />
          <SectionCard
            icon={materialsIcon}
            title="Учебные материалы"
            description="Подготовтесь к тестированию"
            linkText="Открыть материалы"
            linkPath="/materials"
          />
          <SectionCard
            icon={documentsIcon}
            title="Документы"
            description="Инструкции и нормативные акты"
            linkText="Открыть документы"
            linkPath="/documents"
          />
          <SectionCard
            icon={resultsIcon}
            title="Мои результаты"
            description="История прохождения тестов"
            linkText="Посмотреть результаты"
            linkPath="/results"
          />
        </div>
      </section>
    </div>
  );
}