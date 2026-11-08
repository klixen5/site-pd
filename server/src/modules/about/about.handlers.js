export function getAbout(_req, res) {
  res.json({
    title: 'Отдел охраны труда',
    description: 'Обеспечение безопасности и охраны здоровья работников предприятия',
    contacts: {
      phone: '+7 (XXX) XXX-XX-XX',
      email: 'ohrana@enterprise.ru',
      address: 'ул. Примерная, д. 1, каб. 101'
    }
  })
}
