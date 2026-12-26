import PropTypes from "prop-types";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import NotFound from "../../routes/not-found/not-found";
import Lightbox from "./Lightbox";

/**
 * Wraps a page whose photographs have their own addresses. /grappling shows
 * the page; /grappling/3 shows the same page with photograph 3 open.
 */
export default function GalleryPage({ basePath, galleries, children }) {
  const { imageId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const photos = galleries.find((gallery) =>
    gallery.some((photo) => photo.id === imageId),
  );

  if (imageId !== undefined && !photos) return <NotFound />;

  // Moving between photographs replaces the address, so Back always leaves
  // the viewer in one step.
  const show = (photo) =>
    navigate(`${basePath}/${photo.id}`, { replace: true, state });

  const close = () => {
    if (state?.openedFromPage) navigate(-1);
    else navigate(basePath, { replace: true, state: { keepScroll: true } });
  };

  return (
    <>
      {children}
      {photos && (
        <Lightbox
          photos={photos}
          index={photos.findIndex((photo) => photo.id === imageId)}
          onShow={show}
          onClose={close}
        />
      )}
    </>
  );
}

GalleryPage.propTypes = {
  basePath: PropTypes.string.isRequired,
  galleries: PropTypes.arrayOf(PropTypes.array).isRequired,
  children: PropTypes.node.isRequired,
};
