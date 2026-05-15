import { arrayCards } from '@/utils/data';
import GridDistortion from './GridDistortion';
import { baseUrl } from '@/utils/functions';

export const ContainerGridDistortion = () => {
  return (
    <>
      <section className='am-container-cards'>
        <GridDistortion
          imageSrc={baseUrl('/assets/my-bg.avif')}
          grid={10}
          mouse={0.1}
          strength={0.15}
          relaxation={0.9}
          className='custom-class'
        />
      </section>
    </>
  );
};
