 // === Music Play Button ===
  const playBtn = document.getElementById("playBtn");
  const audio = document.getElementById("audio");
  const equalizerMini = document.getElementById("equalizerMini");

  playBtn.addEventListener("click", function () {
    if (audio.paused) {
      audio.play();
      document.body.classList.add("playing");
      equalizerMini.style.display = "flex";
    } else {
      audio.pause();
      document.body.classList.remove("playing");
      equalizerMini.style.display = "none";
    }
  });

// Toggle tombol follow/unfollow
document.addEventListener("DOMContentLoaded", () => {
  const followBtns = document.querySelectorAll(".btn-outline-primary");

  followBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.innerText === "Follow") {
        btn.innerText = "Following";
        btn.classList.remove("btn-outline-primary");
        btn.classList.add("btn-primary");
      } else {
        btn.innerText = "Follow";
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-outline-primary");
      }
    });
  });

  // Modal gambar
  const postImgs = document.querySelectorAll(".post-img");
  const modalImage = document.getElementById("modalImage");
  const imageModal = new bootstrap.Modal(document.getElementById("imageModal"));
  const likeBtn = document.getElementById("likeBtn");
  const likeIcon = likeBtn.querySelector("i");

  postImgs.forEach(img => {
    img.addEventListener("click", () => {
      modalImage.src = img.src;
      likeBtn.classList.remove("liked");
      likeIcon.classList.remove("bi-heart-fill");
      likeIcon.classList.add("bi-heart");
      imageModal.show();
    });
  });

  // Like button toggle
  likeBtn.addEventListener("click", () => {
    if (likeBtn.classList.contains("liked")) {
      likeBtn.classList.remove("liked");
      likeIcon.classList.remove("bi-heart-fill");
      likeIcon.classList.add("bi-heart");
    } else {
      likeBtn.classList.add("liked");
      likeIcon.classList.remove("bi-heart");
      likeIcon.classList.add("bi-heart-fill");
    }
  });
});
