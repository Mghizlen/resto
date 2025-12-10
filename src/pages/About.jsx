import { ScrollAnimationWrapper } from '../components/ScrollAnimationWrapper';
import styles from './About.module.css';

export const About = () => {
  const team = [
    {
      name: 'Chef Alexandre Dubois',
      role: 'Executive Chef',
      photo: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800',
      bio: 'With 20 years of culinary experience, Chef Alexandre brings French techniques with modern innovation.',
    },
    {
      name: 'Maria Santos',
      role: 'Head Pastry Chef',
      photo: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=800',
      bio: 'Maria creates exquisite desserts that are as beautiful as they are delicious.',
    },
    {
      name: 'James Thompson',
      role: 'Sommelier',
      photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800',
      bio: 'James curates our wine selection, pairing the perfect wines with every dish.',
    },
  ];

  const values = [
    {
      icon: '🌿',
      title: 'Fresh Ingredients',
      description: 'We source locally and seasonally for the highest quality.',
    },
    {
      icon: '👨‍🍳',
      title: 'Culinary Excellence',
      description: 'Every dish is crafted with passion and precision.',
    },
    {
      icon: '🤝',
      title: 'Warm Hospitality',
      description: 'We treat every guest like family.',
    },
    {
      icon: '♻️',
      title: 'Sustainability',
      description: 'Committed to eco-friendly practices in everything we do.',
    },
  ];

  const milestones = [
    {
      year: '2010',
      title: 'The Beginning',
      description: 'La Maison opened its doors with a vision to bring authentic French cuisine to the city.',
    },
    {
      year: '2013',
      title: 'Michelin Recognition',
      description: 'Received our first Michelin star for culinary excellence.',
    },
    {
      year: '2017',
      title: 'Expansion',
      description: 'Added our café section, bringing artisan coffee and pastries to the community.',
    },
    {
      year: '2020',
      title: 'Innovation',
      description: 'Introduced sustainable sourcing and farm-to-table partnerships.',
    },
    {
      year: '2025',
      title: 'Today',
      description: 'Continuing to serve exceptional dining experiences to thousands of satisfied guests.',
    },
  ];

  return (
    <div className={styles['about-page']}>
      <div className={styles['about-header']}>
        <ScrollAnimationWrapper animation="fadeUp">
          <h1>About La Maison</h1>
          <p>Our story, our passion, our commitment to excellence</p>
        </ScrollAnimationWrapper>
      </div>

      <div className={styles['about-container']}>
        <div className={styles['story-section']}>
          <ScrollAnimationWrapper animation="slideInLeft">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200"
              alt="Restaurant interior"
              className={styles['story-image']}
            />
          </ScrollAnimationWrapper>
          <ScrollAnimationWrapper animation="slideInRight">
            <div className={styles['story-content']}>
              <h2>Our Story</h2>
              <p>
                La Maison was born from a simple dream: to create a space where
                exceptional food meets genuine hospitality. What started as a small
                bistro has grown into a beloved dining destination.
              </p>
              <p>
                Our journey has been guided by a commitment to quality, innovation,
                and creating memorable experiences for every guest who walks through
                our doors.
              </p>
              <p>
                Today, we continue to honor traditional culinary techniques while
                embracing modern flavors and sustainable practices. Every dish tells
                a story, and we're honored to share ours with you.
              </p>
            </div>
          </ScrollAnimationWrapper>
        </div>

        <div className={styles['team-section']}>
          <ScrollAnimationWrapper animation="fadeUp">
            <h2>Meet Our Team</h2>
          </ScrollAnimationWrapper>
          <div className={styles['team-grid']}>
            {team.map((member, index) => (
              <ScrollAnimationWrapper
                key={index}
                animation="fadeUp"
                delay={index * 0.15}
              >
                <div className={styles['team-card']}>
                  <img
                    src={member.photo}
                    alt={member.name}
                    className={styles['team-photo']}
                  />
                  <div className={styles['team-info']}>
                    <h3>{member.name}</h3>
                    <span className={styles.role}>{member.role}</span>
                    <p>{member.bio}</p>
                  </div>
                </div>
              </ScrollAnimationWrapper>
            ))}
          </div>
        </div>

        <ScrollAnimationWrapper animation="fadeUp">
          <div className={styles['values-section']}>
            <h2>Our Values</h2>
            <div className={styles['values-grid']}>
              {values.map((value, index) => (
                <ScrollAnimationWrapper
                  key={index}
                  animation="scaleIn"
                  delay={index * 0.1}
                >
                  <div className={styles['value-card']}>
                    <div className={styles['value-icon']}>{value.icon}</div>
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>
                </ScrollAnimationWrapper>
              ))}
            </div>
          </div>
        </ScrollAnimationWrapper>

        <div className={styles['timeline-section']}>
          <ScrollAnimationWrapper animation="fadeUp">
            <h2>Our Journey</h2>
          </ScrollAnimationWrapper>
          <div className={styles.timeline}>
            {milestones.map((milestone, index) => (
              <ScrollAnimationWrapper
                key={index}
                animation="fadeUp"
                delay={index * 0.1}
              >
                <div className={styles['timeline-item']}>
                  <div className={styles['timeline-year']}>{milestone.year}</div>
                  <div className={styles['timeline-content']}>
                    <h3>{milestone.title}</h3>
                    <p>{milestone.description}</p>
                  </div>
                </div>
              </ScrollAnimationWrapper>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
