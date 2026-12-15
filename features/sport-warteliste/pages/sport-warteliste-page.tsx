import SportWaitlistHeader from '../components/sport-waitlist-header';
import SportWaitlistFormSection from '../components/sport-waitlist-form-section';
import SportWaitlistNext from '../components/sport-waitlist-next';

/**
 * Waiting list `/weitere-sportarten`: header with the honest state (handball
 * only), the form, then what happens with an entry.
 * @returns A JSX element composing header, form and steps.
 */
export default function SportWartelistePage() {
  return (
    <div className='flex w-full flex-col items-center justify-center'>
      <SportWaitlistHeader />
      <SportWaitlistFormSection />
      <SportWaitlistNext />
    </div>
  );
}
