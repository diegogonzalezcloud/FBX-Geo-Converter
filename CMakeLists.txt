cmake_minimum_required(VERSION 3.20)
project(fbx_geo_web LANGUAGES C CXX)
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

include(FetchContent)

set(ASSIMP_BUILD_TESTS OFF CACHE BOOL "" FORCE)
set(ASSIMP_BUILD_SAMPLES OFF CACHE BOOL "" FORCE)
set(ASSIMP_BUILD_ASSIMP_TOOLS OFF CACHE BOOL "" FORCE)
set(ASSIMP_BUILD_ZLIB ON CACHE BOOL "" FORCE)
set(ASSIMP_INSTALL OFF CACHE BOOL "" FORCE)
set(BUILD_SHARED_LIBS OFF CACHE BOOL "" FORCE)
set(ASSIMP_WARNINGS_AS_ERRORS OFF CACHE BOOL "" FORCE)
set(ASSIMP_BUILD_ALL_IMPORTERS_BY_DEFAULT OFF CACHE BOOL "" FORCE)
set(ASSIMP_BUILD_FBX_IMPORTER ON CACHE BOOL "" FORCE)
set(ASSIMP_BUILD_ALL_EXPORTERS_BY_DEFAULT OFF CACHE BOOL "" FORCE)
set(ASSIMP_BUILD_COLLADA_EXPORTER ON CACHE BOOL "" FORCE)
set(ASSIMP_BUILD_GLTF_EXPORTER ON CACHE BOOL "" FORCE)

FetchContent_Declare(
  assimp
  GIT_REPOSITORY https://github.com/assimp/assimp.git
  GIT_TAG v6.0.5
  GIT_SHALLOW TRUE
)
FetchContent_MakeAvailable(assimp)

add_executable(assimp_bridge src/assimp_bridge.cpp)
target_link_libraries(assimp_bridge PRIVATE assimp)

set_target_properties(assimp_bridge PROPERTIES
  OUTPUT_NAME "assimp"
  SUFFIX ".js"
)

target_link_options(assimp_bridge PRIVATE
  "-sWASM=1"
  "-sMODULARIZE=1"
  "-sEXPORT_NAME=AssimpModule"
  "-sENVIRONMENT=web,worker"
  "-sALLOW_MEMORY_GROWTH=1"
  "-sINITIAL_MEMORY=67108864"
  "-sMAXIMUM_MEMORY=2147483648"
  "-sFILESYSTEM=1"
  "-sEXPORTED_RUNTIME_METHODS=['FS','ccall','UTF8ToString']"
  "-sEXPORTED_FUNCTIONS=['_convert_fbx_to_dae','_convert_fbx_to_glb','_assimp_last_error','_malloc','_free']"
  "-sASSERTIONS=0"
  "-O3"
)
