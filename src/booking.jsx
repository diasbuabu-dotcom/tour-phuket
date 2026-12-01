import { useEffect, useId, useRef, useState } from 'react';
import { CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, X } from 'lucide-react';
import { services, staff } from './data.js';

const images = (file) => `${import.meta.env.BASE_URL}images/${file}`;
const monthFormatter = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' });
const dateFormatter = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long' });
const dateKey = (date) => [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-');
const dayStart = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const slotDate = (date, time) => {
  const [hour, minute] = time.split(':').map(Number);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour, minute);
};
const schedule = ['09:30', '10:15', '11:00', '11:45', '13:00', '14:00', '15:30', '16:15', '17:30', '18:15', '19:00', '20:00'];

export function Modal({ title, close, children, wide = false }) {
  const dialog = useRef(null);
  const heading = useId();

  useEffect(() => {
    const previous = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const element = dialog.current;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      previous?.focus({ preventScroll: true });
    };
  }, []);

  return <dialog ref={dialog} className={`dialog ${wide ? 'dialog-wide' : ''}`} aria-labelledby={heading}
    onCancel={(event) => { event.preventDefault(); close(); }}
    onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
    <div className="dialog-inner">
      <div className="dialog-head">
        <div><span className="eyebrow">{wide ? 'АПТЕКА ЛИСТОК' : 'КОНТАКТЫ'}</span><h2 id={heading}>{title}</h2></div>
        <button type="button" className="icon-button" onClick={close} aria-label="Закрыть окно"><X size={22} /></button>
      </div>
      {children}
    </div>
  </dialog>;
}

function Calendar({ today, value, onChange }) {
  const [month, setMonth] = useState(() => new Date((value ?? today).getFullYear(), (value ?? today).getMonth(), 1));
  const firstMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const lastMonth = new Date(today.getFullYear(), today.getMonth() + 3, 1);
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const padding = (month.getDay() + 6) % 7;

  function move(offset) {
    setMonth(new Date(month.getFullYear(), month.getMonth() + offset, 1));
  }

  return <div className="calendar">
    <div className="calendar-top">
      <button type="button" className="icon-button" disabled={month <= firstMonth} onClick={() => move(-1)} aria-label="Предыдущий месяц"><ChevronLeft size={20} /></button>
      <strong aria-live="polite">{monthFormatter.format(month)}</strong>
      <button type="button" className="icon-button" disabled={month >= lastMonth} onClick={() => move(1)} aria-label="Следующий месяц"><ChevronRight size={20} /></button>
    </div>
    <div className="calendar-grid">
      {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map(day => <span className="week-day" key={day}>{day}</span>)}
      {Array.from({ length: padding }, (_, index) => <span aria-hidden="true" key={`space-${index}`} />)}
      {Array.from({ length: days }, (_, index) => {
        const date = new Date(month.getFullYear(), month.getMonth(), index + 1);
        const selected = value && dateKey(value) === dateKey(date);
        return <button type="button" className="date-cell" key={index} disabled={date < today} aria-pressed={Boolean(selected)}
          aria-current={dateKey(date) === dateKey(today) ? 'date' : undefined}
          aria-label={dateFormatter.format(date)} onClick={() => onChange(date)}>{index + 1}</button>;
      })}
    </div>
  </div>;
}

export function Booking({ initialService, close, goHome }) {
  const [stage, setStage] = useState(initialService ? (services.find(item => item.id === initialService).staff.length ? 'staff' : 'schedule') : 'service');
  const [serviceId, setServiceId] = useState(initialService);
  const [staffId, setStaffId] = useState('');
  const [date, setDate] = useState(null);
  const [time, setTime] = useState('');
  const [fields, setFields] = useState({ name: '', phone: '', comment: '' });
  const [errors, setErrors] = useState({});
  const stepFocus = useRef(null);
  const service = services.find(item => item.id === serviceId);
  const phases = [
    { id: 'service', title: 'Услуга' },
    ...(!service || service.staff.length ? [{ id: 'staff', title: 'Специалист' }] : []),
    { id: 'schedule', title: 'Дата и время' }, { id: 'details', title: 'Ваши данные' },
    { id: 'success', title: 'Подтверждение' },
  ];
  const stepIndex = phases.findIndex(item => item.id === stage);
  const titles = { service: 'Выберите услугу', staff: 'Выберите специалиста', schedule: 'Дата и время визита', details: 'Ваши контактные данные', success: 'Запись подтверждена' };
  const now = new Date();
  const today = dayStart(now);
  const busy = (slot, index) => slotDate(date, slot) <= now || ((index + date.getDate()) % 5 === 0);

  useEffect(() => {
    stepFocus.current?.focus({ preventScroll: true });
    stepFocus.current?.closest('dialog')?.scrollTo({ top: 0 });
  }, [stage]);

  function chooseService(id) {
    if (id !== serviceId) {
      setServiceId(id);
      setStaffId('');
      setDate(null);
      setTime('');
    }
  }

  function chooseStaff(id) {
    if (staffId !== id) {
      setStaffId(id);
      setTime('');
    }
  }

  function chooseDate(value) {
    if (!date || dateKey(value) !== dateKey(date)) {
      setDate(value);
      setTime('');
    }
  }

  function changeField(event) {
    const { name, value } = event.target;
    setFields(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: '' }));
  }

  function confirm(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!fields.name.trim()) nextErrors.name = 'Укажите ваше имя.';
    const digits = fields.phone.replace(/\D/g, '');
    if (!/^[+\d\s()-]+$/.test(fields.phone) || digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Введите номер телефона с 10–15 цифрами.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      event.currentTarget.elements.namedItem(Object.keys(nextErrors)[0])?.focus();
      return;
    }
    if (slotDate(date, time) <= new Date()) {
      setTime('');
      setStage('schedule');
      return;
    }
    setStage('success');
  }

  const nextDisabled = (stage === 'service' && !service) || (stage === 'staff' && !staffId) || (stage === 'schedule' && (!date || !time));
  const description = {
    service: 'Выберите, с чем вам помочь в аптеке.',
    staff: 'Выберите специалиста для вашего визита.',
    schedule: 'Показаны примерные слоты на ближайшие месяцы.',
    details: 'Это демозапись. Для проверки используйте вымышленные данные.',
  };

  return <Modal title={titles[stage]} close={close} wide>
    <div ref={stepFocus} tabIndex={-1} className="step-focus">
      {stage !== 'success' && <>
        <ol className="steps" aria-label="Этапы записи">
          {phases.map((phase, index) => <li key={phase.id} className={index <= stepIndex ? 'step-active' : ''} aria-current={index === stepIndex ? 'step' : undefined}>
            <span>{index < stepIndex ? <Check size={14} /> : index + 1}</span><small>{phase.title}</small>
          </li>)}
        </ol>
        <p className="step-description">{description[stage]}</p>
      </>}
      {stage === 'service' && <div className="option-list" aria-label="Услуги">
        {services.map(({ id, title, icon: Icon, price, duration }) => <button type="button" className="option" aria-pressed={serviceId === id} key={id} onClick={() => chooseService(id)}>
          <span className="soft-icon"><Icon size={21} /></span>
          <span className="option-text"><strong>{title}</strong><small>{duration} мин · {price}</small></span>
          <span className="choice-indicator">{serviceId === id && <Check size={14} />}</span>
        </button>)}
      </div>}
      {stage === 'staff' && <div className="option-list" aria-label="Специалисты">
        {service.staff.map(id => <button type="button" className="option" aria-pressed={staffId === id} key={id} onClick={() => chooseStaff(id)}>
          <span className="avatar staff-avatar"><img src={images(staff[id].image)} alt="" /></span>
          <span className="option-text"><strong>{staff[id].name}</strong><small>{staff[id].role}</small></span>
          <span className="choice-indicator">{staffId === id && <Check size={14} />}</span>
        </button>)}
      </div>}
      {stage === 'schedule' && <div className="schedule-layout">
        <Calendar today={today} value={date} onChange={chooseDate} />
        <div className="slots">
          <h3><Clock3 size={17} /> Время визита</h3>
          {!date ? <p>Выберите день в календаре.</p> : <>
            <div className="slot-grid">
              {schedule.map((slot, index) => <button type="button" key={slot} disabled={busy(slot, index)}
                aria-pressed={time === slot} className="slot" onClick={() => setTime(slot)}
                aria-label={busy(slot, index) ? `${slot}, недоступно` : slot}>{slot}</button>)}
            </div>
            {schedule.every(busy) && <p>На этот день свободного времени нет. Выберите другую дату.</p>}
          </>}
        </div>
      </div>}
      {stage === 'details' && <form id="details-form" className="details-form" onSubmit={confirm} noValidate>
        <label htmlFor="booking-name">Имя <span>*</span></label>
        <input id="booking-name" name="name" value={fields.name} onChange={changeField} autoComplete="off" placeholder="Например, Анна" maxLength={80} required
          aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
        {errors.name && <p id="name-error" role="alert" className="field-error">{errors.name}</p>}
        <label htmlFor="booking-phone">Телефон <span>*</span></label>
        <input type="tel" id="booking-phone" name="phone" value={fields.phone} onChange={changeField} autoComplete="off" placeholder="+7 (900) 000-00-00" maxLength={30} required
          aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} />
        {errors.phone && <p id="phone-error" role="alert" className="field-error">{errors.phone}</p>}
        <label htmlFor="booking-comment">Комментарий <small>необязательно</small></label>
        <textarea name="comment" id="booking-comment" value={fields.comment} onChange={changeField} placeholder="Например, номер заказа для самовывоза" rows={3} maxLength={300} />
      </form>}
      {stage === 'success' && <div className="success" role="status">
        <span className="success-mark"><Check size={35} strokeWidth={2.3} /></span>
        <p><strong>{fields.name.trim()}</strong>, ваша демонстрационная запись оформлена.</p>
        <dl><div><dt>Услуга</dt><dd>{service.title}</dd></div>
          {staffId && <div><dt>Специалист</dt><dd>{staff[staffId].name}</dd></div>}
          <div><dt>Дата и время</dt><dd><CalendarDays size={17} /> {dateFormatter.format(date)} в {time}</dd></div></dl>
        <button type="button" className="button button-primary" onClick={goHome}>Вернуться на главную</button>
      </div>}
      {stage !== 'success' && <div className="dialog-actions">
        {stepIndex > 0
          ? <button type="button" className="button button-quiet" onClick={() => setStage(phases[stepIndex - 1].id)}><ChevronLeft size={17} /> Назад</button>
          : <button type="button" className="button button-quiet" onClick={close}>Отмена</button>}
        {stage === 'details'
          ? <button type="submit" form="details-form" className="button button-primary">Подтвердить запись</button>
          : <button type="button" className="button button-primary" disabled={nextDisabled} onClick={() => setStage(phases[stepIndex + 1].id)}>Продолжить</button>}
      </div>}
    </div>
  </Modal>;
}
