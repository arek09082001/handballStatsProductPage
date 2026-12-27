import VideoRequestHeader from '../components/video-request-header';
import VideoRequestFormSection from '../components/video-request-form-section';
import VideoRequestNext from '../components/video-request-next';

/**
 * Video request `/video-anfrage` — for what cannot be booked on `/preise`: the
 * unfinished "Video Analyse" tier, video for a whole club, a question before
 * buying. Court header with the state of the analysis tier, paper band with the
 * form, then what happens after sending.
 * @returns A JSX element composing the request header, the form and the steps.
 */
export default function VideoAnfragePage() {
  return (
    <div className='flex w-full flex-col items-center justify-center'>
      <VideoRequestHeader />
      <VideoRequestFormSection />
      <VideoRequestNext />
    </div>
  );
}
