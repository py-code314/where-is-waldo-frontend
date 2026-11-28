/* -------------------- Styles -------------------- */
import styles from './HowToPlay.module.css'

const HowToPlay = ({ howToRef }) => {
  return (
    <>
      <section ref={howToRef} className={styles.howTo}>
        <div className={styles.subSection}>
          <h2 className={styles.sectionTitle}>How to Play</h2>
          {/* Instructions  */}
          <div className={styles.instructions}>
            <p>
              <strong>On Desktop: </strong>
              Use the mouse wheel to zoom in and out. Click and hold the left
              mouse button, then drag to move around the image.
            </p>
            <p>
              <strong>On Mobile: </strong>
              Use two-finger pinch gesture to zoom in and out of the image. Drag a
              single finger across the screen to pan the image.
            </p>
          </div>
        </div>

        <div className={styles.subSection}>
          <h3 className={styles.subSectionTitle}>Tips to Play</h3>
          {/* Tips  */}
          <ul className={styles.tips}>
            <li>
              <strong>Start at One Corner: </strong>
              Start by choosing a corner of the image and scan the scene row by
              row so you don&apos;t miss anything.
            </li>
            <li>
              <strong>Search in Small Sections: </strong>Divide the picture
              mentally into smaller areas instead of trying to process the whole
              image at once. Finish checking a section before moving to a
              different area.
            </li>
            <li>
              <strong>Check near the Edges: </strong>
              Characters often hide near the borders of the scene where players
              rarely look.
            </li>
            <li>
              <strong>Revisit Areas Scanned too Quickly: </strong>
              If you fail to identify a character on a first attempt, return to
              areas you moved through quickly and look at them again with more
              attention.
            </li>
            <li>
              <strong>Use Zoom Carefully: </strong>
              Zoom in on dense crowds or intricate backgrounds where details are
              not clear enough at normal scale.
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}
 
export default HowToPlay;