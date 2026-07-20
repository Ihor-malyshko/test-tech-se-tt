import { useDispatch, useSelector } from 'react-redux';
import Input from '@/components/ui/Input/Input';
import Radio from '@/components/ui/Radio/Radio';
import Button from '@/components/ui/Button/Button';
import { IconClose } from '@/components/icons/Icons';
import {
  CAMPER_FORMS,
  ENGINE_OPTIONS,
  TRANSMISSION_OPTIONS,
} from '@/constants/filters';
import {
  clearFilters,
  searchCampers,
  setEngine,
  setForm,
  setLocation,
  setTransmission,
} from '@/app/campersSlice';
import styles from './FiltersSidebar.module.css';

function RadioGroup({ title, name, options, value, onChange }) {
  return (
    <div className={styles.section}>
      <h3 className={styles.sectionTitle}>{title}</h3>
      <div className={styles.radioList}>
        {options.map(({ value: optionValue, label }) => (
          <Radio
            key={optionValue}
            name={name}
            label={label}
            value={optionValue}
            checked={value === optionValue}
            onChange={() => onChange(value === optionValue ? '' : optionValue)}
          />
        ))}
      </div>
    </div>
  );
}

export default function FiltersSidebar() {
  const dispatch = useDispatch();
  const { location, form, engine, transmission } = useSelector(
    (state) => state.campers.filters,
  );

  const handleClearFilters = () => {
    dispatch(clearFilters());
    dispatch(searchCampers());
  };

  return (
    <aside className={styles.sidebar}>
      <Input
        label="Location"
        icon="pin"
        placeholder="Kyiv, Ukraine"
        value={location}
        onChange={(event) => dispatch(setLocation(event.target.value))}
      />

      <div className={styles.group}>
        <h2 className={styles.groupTitle}>Filters</h2>

        <RadioGroup
          title="Camper form"
          name="camper-form"
          options={CAMPER_FORMS}
          value={form}
          onChange={(nextValue) => dispatch(setForm(nextValue))}
        />

        <RadioGroup
          title="Engine"
          name="engine"
          options={ENGINE_OPTIONS}
          value={engine}
          onChange={(nextValue) => dispatch(setEngine(nextValue))}
        />

        <RadioGroup
          title="Transmission"
          name="transmission"
          options={TRANSMISSION_OPTIONS}
          value={transmission}
          onChange={(nextValue) => dispatch(setTransmission(nextValue))}
        />
      </div>

      <div className={styles.actions}>
        <Button
          className={styles.searchButton}
          onClick={() => dispatch(searchCampers())}
        >
          Search
        </Button>

        <button
          type="button"
          className={styles.clearButton}
          onClick={handleClearFilters}
        >
          <IconClose className={styles.clearIcon} />
          Clear filters
        </button>
      </div>
    </aside>
  );
}
